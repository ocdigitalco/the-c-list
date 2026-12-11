/**
 * Universal athlete odds engine.
 *
 * Computes hit probabilities for any athlete in any set, for any box type.
 * Used by the Break Hit Calculator on athlete pages.
 *
 * All DB queries happen server-side; the exported functions are async and
 * intended for use in Next.js server components or API routes.
 */

import { rawQuery } from "./db";
import { countPhysicalCards, type PhysicalCardRow } from "./physicalCards";

// ─── Types ───────────────────────────────────────────────────────────────────

export interface OddsResult {
  probability: number;
  percentagePerBox: number;
  oneInXBoxes: number;
  athletePoolShare: number;
  guaranteedPerBox: number;
  cardCount: number;
  /** True when the pool has usable data */
  hasData: boolean;
  /** True when using guaranteed-slot model instead of pack-odds */
  usesGuarantee: boolean;
}

export interface AthleteOdds {
  athleteId: number;
  athleteName: string;
  anyCard: OddsResult;
  numbered: OddsResult;
  auto: OddsResult;
}

export interface BoxFormatConfig {
  label: string;
  packsPerBox: number;
  boxesPerCase: number;
  guaranteedAutos: number;
}

export interface PoolEntry {
  insertSetId: number;
  insertSetName: string;
  parallelName: string | null;
  oddsKey: string;
  weight: number; // 1 / odds_denominator
  isAuto: boolean;
  isNumbered: boolean;
  totalAppsInIS: number;
}

interface AthletePoolEntry extends PoolEntry {
  playerApps: number;
}

// ─── Odds normalization ──────────────────────────────────────────────────────

import { normalizeOddsObj } from "./parseOdds";
export { normalizeOddsObj };

// ─── Insert set name → odds key prefix resolution ───────────────────────────

const ODDS_KEY_OVERRIDES: Record<string, string> = {
  "Base Chrome": "Base Chrome Variations",
  "Base Chrome Autographs": "Base Chrome Autograph Variations",
  "Clubhouse Collection Autographed Relics": "Clubhouse Collection Autograph Relics",
  "Clubhouse Collection Dual Autographed Relics": "Clubhouse Collection Dual Autograph Relics",
  "Flashbacks Autographed Relics": "Flashback Autographed Relics",
  "Best Of 2025 Autographs": "Best of 2025 Autographs",
  "Best Tek": "Best-Tek",
  "Best Tek Autographs": "Best-Tek Autographs",
  "Best Mix Autographs": "Best Mix Autograph Diecuts",
  "Prospect Patch Autographs": "Prospect Patch Autograph",
  "Strokes Of Gold": "Strokes of Gold",
  "8-Bit Ballers": "8 Bit Ballers",
  "1980-81 Topps Basketball": "1980-81 Topps Basketball Insert",
  "1980-81 Topps Basketball Autographs": "1980-81 Topps Basketball Autograph",
  "1980-81 Topps Basketball Triple Autographs": "1980-81 Topps Basketball Triple Autograph",
  "1980-81 Topps Rookie Autographs": "1980-81 Topps Basketball Rookie Autograph",
  "Flagship Real One Autographs – Spike Lee": "Flagship Real One Spike Lee Autograph",
  "Flagship Real One Relics": "Flagship Real One Relic",
  "Flagship Real Ones Autographs": "Flagship Real One Autograph",
  "Flagship Real Ones Rookie Autographs": "Flagship Real One Rookie Autograph",
  "Own The Game": "Own the Game",
  "Rookie Photo Shoot Autographs": "Rookie Photo Shoot Autograph",
  "Rookie Photo Shoot Dual Autographs": "Rookie Photo Shoot Dual Autograph",
  "Social Media Follow Back Redemptions": "Social Follow Back Redemption",
  "Stars of the NBA": "Stars of NBA",
  "Team Color Border Variation": "Base Team Color Border Variation",
  "Golden Mirror Image Variations": "Base Golden Mirror Image Variations",
  "Clear Variation": "Base Clear Variation",
  "Player Number Variation": "Base Player Number Variation",
  "Finest Partnerships": "Finest Partnerships Dual Autographs",
  "Finest Autographs": "Autographs",
  "Finest Rookie Autographs": "Rookie Autographs",
  "Cosmic Chrome Autographs": "Cosmic Chrome Autograph Variation",
  "Cosmic Chrome Autographs II": "Cosmic Chrome Autograph Variation II",
  "Electro Static Signatures": "Electro-Static Signatures",
  "Starfractor": "StarFractor",
  "Re Entry": "Re-Entry",
};

function resolvePrefix(
  name: string,
  packOddsData: Record<string, number>
): string {
  if (name === "Base Set") return "Base";
  const overridden = ODDS_KEY_OVERRIDES[name];
  if (overridden) return overridden;
  if (name in packOddsData) return name;
  // Case-insensitive fallback
  const ciMatch = Object.keys(packOddsData).find(
    (k) => k.toLowerCase() === name.toLowerCase()
  );
  if (ciMatch) return ciMatch;
  // Prefer the subset's own name when odds keys are composed as "{name} <tier>"
  // (e.g. "Base Cards Base" / "Base Cards Refractors"); avoids collapsing to "Base".
  if (Object.keys(packOddsData).some((k) => k.startsWith(`${name} `))) return name;
  // Base subset variants
  if (name.startsWith("Base")) {
    if ("Base Cards" in packOddsData) return "Base Cards";
    const hasBasePrefix = Object.keys(packOddsData).some((k) =>
      k.startsWith("Base ")
    );
    if (hasBasePrefix) return "Base";
  }
  return name;
}

function lookupDenom(
  packOddsData: Record<string, number>,
  prefix: string,
  parallelName?: string
): number | null {
  if (parallelName) {
    return (
      packOddsData[`${prefix} ${parallelName}`] ??
      packOddsData[`${prefix} ${parallelName} Parallel`] ??
      null
    );
  }
  return (
    packOddsData[prefix] ??
    packOddsData[`${prefix} Geometric`] ??
    packOddsData[`${prefix} Refractor`] ??
    packOddsData[`${prefix} Refractor Parallel`] ??
    packOddsData[`${prefix} Base`] ??
    packOddsData[`${prefix} Refractors`] ??
    null
  );
}

// ─── Pool building ───────────────────────────────────────────────────────────

interface InsertSetRow {
  id: number;
  name: string;
  is_autograph: number;
}

interface ParallelRow {
  insert_set_id: number;
  name: string;
  print_run: number | null;
}

interface AppCountRow {
  insert_set_id: number;
  total_apps: number;
}

interface PlayerAppRow {
  insert_set_id: number;
  player_apps: number;
}

/**
 * Build the full odds pool for a set + box type.
 * Returns one entry per (insert_set, parallel) pair that has a matching odds key.
 */
export async function buildOddsPool(
  setId: number,
  packOddsData: Record<string, number>
): Promise<PoolEntry[]> {
  // Get all insert sets for this set
  const insertSetRows = await rawQuery.all<InsertSetRow>(
    "SELECT id, name, is_autograph FROM insert_sets WHERE set_id = ?",
    setId
  );

  if (insertSetRows.length === 0) return [];

  const isIds = insertSetRows.map((r) => r.id);
  const placeholders = isIds.map(() => "?").join(",");

  // Get all parallels for these insert sets
  const parallelRows = await rawQuery.all<ParallelRow>(
    `SELECT insert_set_id, name, print_run FROM parallels WHERE insert_set_id IN (${placeholders})`,
    ...isIds
  );

  // Total distinct physical cards per insert set (the odds pool size), via the
  // shared helper: numbered cards collapse by card_number; numberless cards
  // count per card (co-subjects grouped).
  const oddsAppRows = await rawQuery.all<{ aid: number; insert_set_id: number; code: string; player_id: number }>(
    `SELECT pa.id AS aid, pa.insert_set_id, pa.card_number AS code, pa.player_id
     FROM player_appearances pa WHERE pa.insert_set_id IN (${placeholders})`,
    ...isIds
  );
  const oddsCoRows = await rawQuery.all<{ appearance_id: number; co_player_id: number }>(
    `SELECT acp.appearance_id, acp.co_player_id FROM appearance_co_players acp
     JOIN player_appearances pa ON pa.id = acp.appearance_id
     WHERE pa.insert_set_id IN (${placeholders})`,
    ...isIds
  );
  const oddsCoIds = new Map<number, number[]>();
  for (const c of oddsCoRows) {
    if (!oddsCoIds.has(c.appearance_id)) oddsCoIds.set(c.appearance_id, []);
    oddsCoIds.get(c.appearance_id)!.push(c.co_player_id);
  }
  const oddsBySet = new Map<number, PhysicalCardRow[]>();
  for (const a of oddsAppRows) {
    if (!oddsBySet.has(a.insert_set_id)) oddsBySet.set(a.insert_set_id, []);
    oddsBySet.get(a.insert_set_id)!.push({
      insertSetId: a.insert_set_id, cardNumber: a.code, appearanceId: a.aid,
      playerId: a.player_id, coPlayerIds: oddsCoIds.get(a.aid),
    });
  }
  const totalAppsMap = new Map<number, number>();
  for (const [isid, rows] of oddsBySet) totalAppsMap.set(isid, countPhysicalCards(rows));

  // Group parallels by insert set
  const parallelsByIS = new Map<number, ParallelRow[]>();
  for (const p of parallelRows) {
    if (!parallelsByIS.has(p.insert_set_id)) parallelsByIS.set(p.insert_set_id, []);
    parallelsByIS.get(p.insert_set_id)!.push(p);
  }

  const pool: PoolEntry[] = [];

  for (const is of insertSetRows) {
    const prefix = resolvePrefix(is.name, packOddsData);
    const isAuto = is.is_autograph === 1;
    const totalApps = totalAppsMap.get(is.id) ?? 0;
    if (totalApps === 0) continue;

    // Base entry for this insert set
    const baseDenom = lookupDenom(packOddsData, prefix);
    if (baseDenom !== null && baseDenom > 0) {
      pool.push({
        insertSetId: is.id,
        insertSetName: is.name,
        parallelName: null,
        oddsKey: prefix,
        weight: 1 / baseDenom,
        isAuto,
        isNumbered: isAuto, // auto base cards count as numbered
        totalAppsInIS: totalApps,
      });
    }

    // Parallel entries
    const pars = parallelsByIS.get(is.id) ?? [];
    for (const par of pars) {
      const denom = lookupDenom(packOddsData, prefix, par.name);
      if (denom === null || denom <= 0) continue;
      pool.push({
        insertSetId: is.id,
        insertSetName: is.name,
        parallelName: par.name,
        oddsKey: `${prefix} ${par.name}`,
        weight: 1 / denom,
        isAuto,
        isNumbered: par.print_run !== null,
        totalAppsInIS: totalApps,
      });
    }
  }

  return pool;
}

// ─── Athlete-specific pool ───────────────────────────────────────────────────

async function getAthleteApps(
  athleteId: number,
  insertSetIds: number[]
): Promise<Map<number, number>> {
  if (insertSetIds.length === 0) return new Map();
  const placeholders = insertSetIds.map(() => "?").join(",");
  const rows = await rawQuery.all<PlayerAppRow>(
    `SELECT insert_set_id, COUNT(*) AS player_apps
     FROM player_appearances
     WHERE player_id = ? AND insert_set_id IN (${placeholders})
     GROUP BY insert_set_id`,
    athleteId,
    ...insertSetIds
  );
  return new Map(rows.map((r) => [r.insert_set_id, r.player_apps]));
}

// ─── Probability math ────────────────────────────────────────────────────────

function calcPoolProbability(
  athleteWeight: number,
  totalWeight: number,
  packsPerBox: number,
  boxes: number,
  guaranteePerBox: number
): number {
  if (totalWeight <= 0 || athleteWeight <= 0) return 0;
  const athleteShare = athleteWeight / totalWeight;

  if (guaranteePerBox >= 1) {
    // Guaranteed-slot model
    const slots = guaranteePerBox * boxes;
    return 1 - Math.pow(1 - athleteShare, slots);
  }
  // Pack-odds model: compound per-pack probability across all packs
  const pPerPack = athleteWeight;
  const totalPacks = packsPerBox * boxes;
  return 1 - Math.pow(1 - Math.min(pPerPack, 1), totalPacks);
}

function buildResult(
  probability: number,
  athletePoolShare: number,
  guaranteedPerBox: number,
  cardCount: number,
  hasData: boolean,
  usesGuarantee: boolean
): OddsResult {
  return {
    probability,
    percentagePerBox: Math.round(probability * 10000) / 100,
    oneInXBoxes: probability > 0 ? Math.round(1 / probability) : 0,
    athletePoolShare,
    guaranteedPerBox,
    cardCount,
    hasData,
    usesGuarantee,
  };
}

// ─── Main exported functions ─────────────────────────────────────────────────

/**
 * Parse pack_odds JSON for a specific box type.
 * Returns null if the box type doesn't exist in the odds.
 */
export function getOddsForBoxType(
  packOddsJson: string | null,
  boxType: string
): Record<string, number> | null {
  if (!packOddsJson) return null;
  const raw = JSON.parse(packOddsJson);
  const firstVal = Object.values(raw)[0];
  const isNested = firstVal !== null && typeof firstVal === "object";

  if (isNested) {
    const data = raw[boxType];
    if (!data || typeof data !== "object") return null;
    return normalizeOddsObj(data as Record<string, unknown>);
  }
  // Flat odds — apply to all box types
  return normalizeOddsObj(raw as Record<string, unknown>);
}

/**
 * Parse box_config JSON and extract config for a specific box type.
 */
export function getBoxConfig(
  boxConfigJson: string | null,
  boxType: string
): BoxFormatConfig | null {
  if (!boxConfigJson) return null;
  const raw = JSON.parse(boxConfigJson);
  const firstVal = Object.values(raw)[0];
  const isMulti = firstVal !== null && typeof firstVal === "object";

  const fmt = isMulti ? raw[boxType] : raw;
  if (!fmt) return null;

  return {
    label: boxType,
    packsPerBox: fmt.packs_per_box ?? 1,
    boxesPerCase: fmt.boxes_per_case ?? 8,
    guaranteedAutos:
      fmt.autos_per_box ??
      fmt.autos_or_memorabilia_per_box ??
      fmt.autos_or_relics_per_box ??
      fmt.autos_or_auto_relics_per_box ??
      0,
  };
}

/**
 * Get all available box type keys from pack_odds or box_config.
 */
export function getBoxTypeKeys(
  packOddsJson: string | null,
  boxConfigJson: string | null
): string[] {
  const keys = new Set<string>();

  if (packOddsJson) {
    const raw = JSON.parse(packOddsJson);
    const firstVal = Object.values(raw)[0];
    if (firstVal !== null && typeof firstVal === "object") {
      for (const k of Object.keys(raw)) keys.add(k);
    }
  }

  if (boxConfigJson) {
    const raw = JSON.parse(boxConfigJson);
    const firstVal = Object.values(raw)[0];
    if (firstVal !== null && typeof firstVal === "object") {
      for (const k of Object.keys(raw)) keys.add(k);
    }
  }

  return Array.from(keys);
}

export interface BulkAthleteOdds {
  playerId: number;
  playerName: string;
  probability: number;
  percentagePerBox: number;
}

/**
 * Compute "any card" hit probability for EVERY athlete in a set at once.
 *
 * Designed for ISR-time page generation on large sets: builds per-insert-set
 * weight factors by folding over the pool once, runs a single grouped
 * appearance query, then computes each athlete's probability from the
 * deduped per-subject card-count map — no per-athlete pool rebuilds.
 */
export async function getBulkAthleteAnyCardOdds(
  setId: number,
  pool: PoolEntry[],
  boxConfig: BoxFormatConfig,
  boxes: number = 1
): Promise<BulkAthleteOdds[]> {
  if (pool.length === 0) return [];

  const { packsPerBox, guaranteedAutos } = boxConfig;

  // Per-insert-set weight factors: weight contribution per single appearance
  const anyFactor = new Map<number, number>();
  const autoFactor = new Map<number, number>();
  let anyTotalWeight = 0;
  let autoTotalWeight = 0;
  for (const entry of pool) {
    const f = entry.weight / entry.totalAppsInIS;
    anyTotalWeight += entry.weight;
    anyFactor.set(entry.insertSetId, (anyFactor.get(entry.insertSetId) ?? 0) + f);
    if (entry.isAuto) {
      autoTotalWeight += entry.weight;
      autoFactor.set(entry.insertSetId, (autoFactor.get(entry.insertSetId) ?? 0) + f);
    }
  }

  // One grouped query: appearances per (player, insert set)
  const isIds = [...new Set(pool.map((e) => e.insertSetId))];
  const placeholders = isIds.map(() => "?").join(",");
  const rows = await rawQuery.all<{
    player_id: number;
    player_name: string;
    insert_set_id: number;
    apps: number;
  }>(
    `SELECT pa.player_id, p.name AS player_name, pa.insert_set_id, COUNT(*) AS apps
     FROM player_appearances pa
     JOIN players p ON p.id = pa.player_id
     WHERE p.set_id = ? AND pa.insert_set_id IN (${placeholders})
     GROUP BY pa.player_id, pa.insert_set_id`,
    setId,
    ...isIds
  );

  // Fold per-player weights
  const perPlayer = new Map<number, { name: string; anyW: number; autoW: number }>();
  for (const r of rows) {
    let p = perPlayer.get(r.player_id);
    if (!p) {
      p = { name: r.player_name, anyW: 0, autoW: 0 };
      perPlayer.set(r.player_id, p);
    }
    p.anyW += r.apps * (anyFactor.get(r.insert_set_id) ?? 0);
    p.autoW += r.apps * (autoFactor.get(r.insert_set_id) ?? 0);
  }

  const usesGuaranteeAuto = guaranteedAutos >= 1;
  const results: BulkAthleteOdds[] = [];
  for (const [playerId, p] of perPlayer) {
    const pAnyFromPacks = calcPoolProbability(p.anyW, anyTotalWeight, packsPerBox, boxes, 0);
    let probability = pAnyFromPacks;
    if (usesGuaranteeAuto && autoTotalWeight > 0) {
      const pAuto = calcPoolProbability(p.autoW, autoTotalWeight, packsPerBox, boxes, guaranteedAutos);
      probability = 1 - (1 - pAnyFromPacks) * (1 - pAuto);
    }
    results.push({
      playerId,
      playerName: p.name,
      probability,
      percentagePerBox: Math.round(probability * 10000) / 100,
    });
  }

  results.sort((a, b) => b.probability - a.probability);
  return results;
}

/**
 * Compute odds for a single athlete in a set for a given box type.
 */
export async function getAthleteOdds(
  setId: number,
  athleteId: number,
  athleteName: string,
  packOddsData: Record<string, number>,
  boxConfig: BoxFormatConfig,
  boxes: number = 1
): Promise<AthleteOdds> {
  const pool = await buildOddsPool(setId, packOddsData);

  // Get this athlete's appearances per insert set
  const uniqueISIds = [...new Set(pool.map((e) => e.insertSetId))];
  const playerAppsMap = await getAthleteApps(athleteId, uniqueISIds);

  const { packsPerBox, guaranteedAutos } = boxConfig;

  // Calculate per-pool weights
  let anyAthleteWeight = 0;
  let anyTotalWeight = 0;
  let anyCardCount = 0;
  let numberedAthleteWeight = 0;
  let numberedTotalWeight = 0;
  let numberedCardCount = 0;
  let autoAthleteWeight = 0;
  let autoTotalWeight = 0;
  let autoCardCount = 0;

  for (const entry of pool) {
    const playerApps = playerAppsMap.get(entry.insertSetId) ?? 0;
    const playerShare = playerApps / entry.totalAppsInIS;
    const athleteW = entry.weight * playerShare;

    // Any card pool
    anyTotalWeight += entry.weight;
    anyAthleteWeight += athleteW;
    if (playerApps > 0) anyCardCount++;

    // Numbered pool
    if (entry.isNumbered) {
      numberedTotalWeight += entry.weight;
      numberedAthleteWeight += athleteW;
      if (playerApps > 0) numberedCardCount++;
    }

    // Auto pool
    if (entry.isAuto) {
      autoTotalWeight += entry.weight;
      autoAthleteWeight += athleteW;
      if (playerApps > 0) autoCardCount++;
    }
  }

  // Calculate probabilities
  const usesGuaranteeAuto = guaranteedAutos >= 1;
  const autoShare = autoTotalWeight > 0 ? autoAthleteWeight / autoTotalWeight : 0;

  const pAuto = usesGuaranteeAuto
    ? calcPoolProbability(autoAthleteWeight, autoTotalWeight, packsPerBox, boxes, guaranteedAutos)
    : calcPoolProbability(autoAthleteWeight, autoTotalWeight, packsPerBox, boxes, 0);

  const pNumberedFromPacks = calcPoolProbability(
    numberedAthleteWeight, numberedTotalWeight, packsPerBox, boxes, 0
  );

  const pAnyFromPacks = calcPoolProbability(
    anyAthleteWeight, anyTotalWeight, packsPerBox, boxes, 0
  );

  // Fold guaranteed auto probability into numbered and any
  let pNumbered: number;
  let pAny: number;
  if (usesGuaranteeAuto) {
    pNumbered = 1 - (1 - pNumberedFromPacks) * (1 - pAuto);
    pAny = 1 - (1 - pAnyFromPacks) * (1 - pAuto);
  } else {
    pNumbered = pNumberedFromPacks;
    pAny = pAnyFromPacks;
  }

  return {
    athleteId,
    athleteName,
    anyCard: buildResult(
      pAny,
      anyTotalWeight > 0 ? anyAthleteWeight / anyTotalWeight : 0,
      0,
      anyCardCount,
      anyTotalWeight > 0,
      false
    ),
    numbered: buildResult(
      pNumbered,
      numberedTotalWeight > 0 ? numberedAthleteWeight / numberedTotalWeight : 0,
      0,
      numberedCardCount,
      numberedTotalWeight > 0,
      false
    ),
    auto: buildResult(
      pAuto,
      autoShare,
      guaranteedAutos,
      autoCardCount,
      autoTotalWeight > 0,
      usesGuaranteeAuto
    ),
  };
}
