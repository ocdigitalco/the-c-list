import { cache } from "react";
import type { Metadata } from "next";
import { db, rawQuery } from "@/lib/db";
import {
  sets,
  players,
  insertSets,
  parallels,
  playerAppearances,
  appearanceCoPlayers,
} from "@/lib/schema";
import { eq, inArray, asc, sql, and } from "drizzle-orm";
import { countPhysicalCards } from "@/lib/physicalCards";
import { label as formatBoxLabel } from "@/lib/boxLabels";
import { notFound, permanentRedirect } from "next/navigation";
import type { LeaderboardRow, InsertSetDetail, BoxConfigSingle, BoxConfigMulti, BoxFormatSummary } from "@/components/sets/types";
import { findOddsKey } from "@/lib/oddsUtils";
import type { PackOddsSlot, BoxFormat } from "@/components/PackOddsCalculator";
import { AthleteDetailClient } from "@/components/sets/AthleteDetailClient";
import { athleteHref } from "@/lib/athletes/util";
import { SITE_URL } from "@/lib/setSeo";
import { buildSetAthleteMeta } from "@/lib/setAthleteSeo";


// 7-day on-demand ISR. ~31k athlete URLs: each renders once on first crawl, then
// serves from the CDN for a week (no write/invocation on repeat views). The
// migration does not enumerate these (no reusable URL helper — hrefs are built
// inline across components and ~1/3 of players have no slug), so they self-heal
// within 7 days of a data change rather than instantly.
export const revalidate = 604800;
export const dynamicParams = true;
// Empty = prebuild nothing but mark the route on-demand ISR (cacheable), not
// per-request dynamic. See the set page for the full rationale.
export function generateStaticParams() {
  return [];
}

// ── Shared, request-cached loaders ───────────────────────────────────────────
// generateMetadata and the page render both resolve the same set+player; wrapping
// the resolution in React cache() means that resolution runs once per request, not
// twice. The page's heavier queries (leaderboard, odds) stay in the render only.
interface ResolvedSetAthlete {
  setRow: NonNullable<Awaited<ReturnType<typeof db.query.sets.findFirst>>>;
  playerData: NonNullable<Awaited<ReturnType<typeof db.query.players.findFirst>>>;
  setSlug: string | null;
  athleteSlug: string | null;
}

const resolveSetAthlete = cache(
  async (rawSetParam: string, rawAthleteParam: string): Promise<ResolvedSetAthlete | null> => {
    const setIsNumeric = /^\d+$/.test(rawSetParam);
    const athleteIsNumeric = /^\d+$/.test(rawAthleteParam);

    let setRow;
    if (setIsNumeric) {
      setRow = await db.query.sets.findFirst({ where: (t, { eq }) => eq(t.id, parseInt(rawSetParam, 10)) });
    } else {
      try {
        const slugRow = await rawQuery.get<{ id: number }>("SELECT id FROM sets WHERE slug = ?", rawSetParam);
        if (slugRow) setRow = await db.query.sets.findFirst({ where: (t, { eq }) => eq(t.id, slugRow.id) });
      } catch { /* slug column may not exist yet */ }
    }
    if (!setRow) return null;
    const setId = setRow.id;

    let playerData;
    if (athleteIsNumeric) {
      playerData = await db.query.players.findFirst({ where: (t, { eq }) => eq(t.id, parseInt(rawAthleteParam, 10)) });
    } else {
      try {
        const slugRow = await rawQuery.get<{ id: number }>(
          "SELECT id FROM players WHERE slug = ? AND set_id = ?", rawAthleteParam, setId
        );
        if (slugRow) playerData = await db.query.players.findFirst({ where: (t, { eq }) => eq(t.id, slugRow.id) });
      } catch { /* slug column may not exist yet */ }
    }
    if (!playerData || playerData.setId !== setId) return null;

    // slug columns aren't in the Drizzle schema object; read them directly.
    let setSlug: string | null = null;
    let athleteSlug: string | null = null;
    try {
      const sr = await rawQuery.get<{ slug: string | null }>("SELECT slug FROM sets WHERE id = ?", setRow.id);
      const ar = await rawQuery.get<{ slug: string | null }>("SELECT slug FROM players WHERE id = ?", playerData.id);
      setSlug = sr?.slug ?? null;
      athleteSlug = ar?.slug ?? null;
    } catch { /* slug column may not exist yet */ }

    return { setRow, playerData, setSlug, athleteSlug };
  }
);

/** Metadata-only stats (distinct cards, autographs, numbered parallels, master). */
const loadSetAthleteSeo = cache(async (playerId: number) => {
  // Distinct physical cards (and autograph cards) for this player, via the
  // shared helper: numbered rows collapse by card_number, numberless rows count
  // per card (co-subjects grouped).
  const cardApps = await rawQuery.all<{ aid: number; insert_set_id: number; code: string; is_autograph: number }>(
    `SELECT pa.id AS aid, pa.insert_set_id, pa.card_number AS code, i.is_autograph
     FROM player_appearances pa
     JOIN insert_sets i ON i.id = pa.insert_set_id
     WHERE pa.player_id = ?`,
    playerId
  );
  const seoCoRows = await rawQuery.all<{ appearance_id: number; co_player_id: number }>(
    `SELECT acp.appearance_id, acp.co_player_id FROM appearance_co_players acp
     JOIN player_appearances pa ON pa.id = acp.appearance_id WHERE pa.player_id = ?`,
    playerId
  );
  const seoCoIds = new Map<number, number[]>();
  for (const c of seoCoRows) {
    if (!seoCoIds.has(c.appearance_id)) seoCoIds.set(c.appearance_id, []);
    seoCoIds.get(c.appearance_id)!.push(c.co_player_id);
  }
  const seoRow = (a: { aid: number; insert_set_id: number; code: string }) => ({
    insertSetId: a.insert_set_id, cardNumber: a.code, appearanceId: a.aid,
    playerId, coPlayerIds: seoCoIds.get(a.aid),
  });
  const cardRow = {
    dc: countPhysicalCards(cardApps.map(seoRow)),
    autos: countPhysicalCards(cardApps.filter((a) => a.is_autograph).map(seoRow)),
  };
  const numberedRow = await rawQuery.get<{ n: number }>(
    `SELECT COUNT(*) AS n
     FROM player_appearances pa
     JOIN parallels par ON par.insert_set_id = pa.insert_set_id
     WHERE pa.player_id = ? AND par.print_run IS NOT NULL`,
    playerId
  );
  const master = await rawQuery.get<{
    slug: string; page_kind: string; set_count: number; card_count: number;
  }>(
    `SELECT a.slug, a.page_kind, a.set_count, a.card_count
     FROM athletes a JOIN players p ON p.athlete_id = a.id WHERE p.id = ?`,
    playerId
  );
  return {
    distinctCards: cardRow?.dc ?? 0,
    autographs: cardRow?.autos ?? 0,
    numberedParallels: numberedRow?.n ?? 0,
    masterSlug: master?.slug ?? null,
    pageKind: master?.page_kind ?? "none",
    setCount: master?.set_count ?? 1,
    cardCount: master?.card_count ?? 0,
  };
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string; athleteId: string }>;
}): Promise<Metadata> {
  const { id, athleteId } = await params;
  const resolved = await resolveSetAthlete(id, athleteId);
  if (!resolved) return {};
  const { setRow, playerData, setSlug, athleteSlug } = resolved;
  const seo = await loadSetAthleteSeo(playerData.id);
  return buildSetAthleteMeta({
    siteUrl: SITE_URL,
    subjectName: playerData.name,
    setName: setRow.name,
    setSlug,
    setId: setRow.id,
    playerSlug: athleteSlug,
    playerId: playerData.id,
    distinctCards: seo.distinctCards,
    autographs: seo.autographs,
    numberedParallels: seo.numberedParallels,
    oneOfOnes: playerData.oneOfOnes ?? 0,
    pageKind: seo.pageKind,
    subjectSetCount: seo.setCount,
    subjectCardCount: seo.cardCount,
    masterHref: seo.masterSlug ? athleteHref(seo.pageKind, seo.masterSlug) : null,
  });
}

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

function isMultiConfig(cfg: BoxConfigSingle | BoxConfigMulti): cfg is BoxConfigMulti {
  const first = Object.values(cfg)[0];
  return first !== null && typeof first === "object";
}

export default async function V2AthletePage({
  params,
}: {
  params: Promise<{ id: string; athleteId: string }>;
}) {
  const { id: rawSetParam, athleteId: rawAthleteParam } = await params;
  const setIsNumeric = /^\d+$/.test(rawSetParam);
  const athleteIsNumeric = /^\d+$/.test(rawAthleteParam);

  // Resolve set + athlete (shared + request-cached with generateMetadata, so the
  // resolution does not run twice per render).
  const resolved = await resolveSetAthlete(rawSetParam, rawAthleteParam);
  if (!resolved) notFound();
  const { setRow, playerData, setSlug, athleteSlug } = resolved;
  const setId = setRow.id;

  // Redirect numeric URLs to the canonical slug URL when both slugs exist.
  if ((setIsNumeric || athleteIsNumeric) && setSlug && athleteSlug) {
    permanentRedirect(`/sets/${setSlug}/athlete/${athleteSlug}`);
  }

  const athleteId = playerData.id;

  // Subject role and label
  let subjectRole = "athlete";
  try {
    const roleRow = await rawQuery.get<{ subject_role: string }>(
      "SELECT subject_role FROM players WHERE id = ?", athleteId
    );
    subjectRole = roleRow?.subject_role ?? "athlete";
  } catch { /* column may not exist yet */ }

  const dominantRoleRow = await rawQuery.get<{ role: string }>(
    `SELECT subject_role as role FROM players WHERE set_id = ? GROUP BY subject_role ORDER BY COUNT(*) DESC LIMIT 1`,
    setId
  );
  const subjectLabel = dominantRoleRow?.role === "character" ? "Characters"
    : dominantRoleRow?.role === "coach" ? "Coaches"
    : dominantRoleRow?.role === "celebrity" ? "Celebrities"
    : dominantRoleRow?.role === "sketch_artist" ? "Sketch Artists"
    : dominantRoleRow?.role === "attraction" ? "Attractions"
    : "Athletes";
  // For entertainment sets the "team" field holds a movie/franchise, not a sports team.
  const teamLabel = dominantRoleRow?.role === "character" ? "Movie" : "Team";

  // Fetch image_url (not in Drizzle schema)
  let playerImageUrl: string | null = null;
  try {
    const imgRow = await rawQuery.get<{ image_url: string | null }>(
      "SELECT image_url FROM players WHERE id = ?", athleteId
    );
    playerImageUrl = imgRow?.image_url ?? null;
  } catch { /* column may not exist */ }

  // Insert set IDs for this set
  const insertSetIdRows = await db
    .select({ id: insertSets.id })
    .from(insertSets)
    .where(eq(insertSets.setId, setId));
  const insertSetIds = insertSetIdRows.map((r) => r.id);

  // Player appearances
  const appearanceRows = await db
    .select({
      id: playerAppearances.id,
      cardNumber: playerAppearances.cardNumber,
      team: playerAppearances.team,
      isRookie: playerAppearances.isRookie,
      subsetTag: playerAppearances.subsetTag,
      formats: playerAppearances.formats,
      insertSetId: playerAppearances.insertSetId,
      insertSetName: insertSets.name,
      isAutograph: insertSets.isAutograph,
    })
    .from(playerAppearances)
    .innerJoin(insertSets, eq(playerAppearances.insertSetId, insertSets.id))
    .where(eq(playerAppearances.playerId, athleteId))
    .orderBy(asc(playerAppearances.cardNumber));

  // Co-players
  const appearanceIds = appearanceRows.map((a) => a.id);
  const coPlayerRows =
    appearanceIds.length > 0
      ? await db
          .select({
            appearanceId: appearanceCoPlayers.appearanceId,
            coPlayerId: players.id,
            coPlayerName: players.name,
          })
          .from(appearanceCoPlayers)
          .innerJoin(players, eq(appearanceCoPlayers.coPlayerId, players.id))
          .where(inArray(appearanceCoPlayers.appearanceId, appearanceIds))
      : [];

  // Look up slugs for co-players
  const coPlayerIds = [...new Set(coPlayerRows.map((r) => r.coPlayerId))];
  const coPlayerSlugMap = new Map<number, string>();
  if (coPlayerIds.length > 0) {
    try {
      const placeholders = coPlayerIds.map(() => "?").join(",");
      const slugRows = await rawQuery.all<{ id: number; slug: string | null }>(
        `SELECT id, slug FROM players WHERE id IN (${placeholders})`,
        ...coPlayerIds
      );
      for (const row of slugRows) {
        if (row.slug) coPlayerSlugMap.set(row.id, row.slug);
      }
    } catch { /* slug column may not exist yet */ }
  }

  const coPlayersByAppearance = new Map<number, { id: number; name: string; slug: string | null }[]>();
  for (const row of coPlayerRows) {
    if (!coPlayersByAppearance.has(row.appearanceId)) {
      coPlayersByAppearance.set(row.appearanceId, []);
    }
    coPlayersByAppearance.get(row.appearanceId)!.push({ id: row.coPlayerId, name: row.coPlayerName, slug: coPlayerSlugMap.get(row.coPlayerId) ?? null });
  }

  // Parallels per insert set
  const playerInsertSetIds = [...new Set(appearanceRows.map((a) => a.insertSetId))];
  const parallelsByIS = new Map<number, { id: number; name: string; printRun: number | null; exclusivity: string | null }[]>();
  if (playerInsertSetIds.length > 0) {
    const parallelRows = await db
      .select()
      .from(parallels)
      .where(inArray(parallels.insertSetId, playerInsertSetIds));
    for (const row of parallelRows) {
      if (!parallelsByIS.has(row.insertSetId)) {
        parallelsByIS.set(row.insertSetId, []);
      }
      parallelsByIS.get(row.insertSetId)!.push({ id: row.id, name: row.name, printRun: row.printRun, exclusivity: row.exclusivity ?? null });
    }
  }

  const teams = [...new Set(appearanceRows.map((a) => a.team).filter(Boolean))] as string[];
  const hasRookie = appearanceRows.some((a) => a.isRookie);

  // Build insert set detail
  const insertSetMap = new Map<number, InsertSetDetail>();
  for (const appearance of appearanceRows) {
    const key = appearance.insertSetId;
    if (!insertSetMap.has(key)) {
      insertSetMap.set(key, {
        insertSetId: key,
        insertSetName: appearance.insertSetName,
        isAutograph: !!appearance.isAutograph,
        appearances: [],
        parallels: parallelsByIS.get(key) ?? [],
      });
    }
    insertSetMap.get(key)!.appearances.push({
      cardNumber: appearance.cardNumber,
      team: appearance.team,
      isRookie: appearance.isRookie,
      subsetTag: appearance.subsetTag,
      formats: appearance.formats ?? null,
      coPlayers: coPlayersByAppearance.get(appearance.id) ?? [],
    });
  }
  const playerInsertSets = Array.from(insertSetMap.values());

  // ── Pack Odds ───────────────────────────────────────────────────────────────
  const hasBoxConfig = !!setRow.boxConfig;
  const hasPackOdds = !!setRow.packOdds;
  // autoKeywords kept as fallback for pack odds slot detection where is_autograph flag isn't available
  const autoKeywords = ["auto", "signature", "graph", "relic", "dual", "triple", "ink", "script", "mark"];

  function singleToBoxFormat(
    label: string,
    fmt: BoxConfigSingle,
    note: string | undefined
  ): BoxFormat {
    const packsPerBox = fmt.packs_per_box ?? 1;
    const boxesPerCase = fmt.boxes_per_case ?? 8;
    const guaranteedAutos =
      fmt.autos_per_box ??
      fmt.autos_or_memorabilia_per_box ??
      fmt.autos_or_relics_per_box ??
      fmt.autos_or_auto_relics_per_box ??
      0;
    return {
      label,
      boxesPerCase,
      packsPerCase: boxesPerCase * packsPerBox,
      packsPerBox,
      guaranteedAutos,
      autoRowLabel:
        fmt.autos_or_memorabilia_per_box != null
          ? "Autograph or Memorabilia"
          : fmt.autos_or_relics_per_box != null
          ? "Autograph or Relic"
          : fmt.autos_or_auto_relics_per_box != null
          ? "Autograph or Relic"
          : undefined,
      note,
      totalPacksProduced: fmt.total_packs_produced ?? undefined,
    };
  }

  function buildNote(fmtPairs: { label: string; fmt: BoxConfigSingle }[]): string | undefined {
    const parts: string[] = [];
    for (const { label, fmt } of fmtPairs) {
      const guarantees: string[] = [];
      if (fmt.autos_or_memorabilia_per_box != null) {
        guarantees.push(`${fmt.autos_or_memorabilia_per_box} auto or memorabilia`);
      } else if (fmt.autos_or_relics_per_box != null) {
        guarantees.push(`${fmt.autos_or_relics_per_box} auto or relic`);
      } else {
        if (fmt.autos_per_box != null) guarantees.push(`${fmt.autos_per_box} auto`);
        if (fmt.nba_autos_per_box != null) guarantees.push(`${fmt.nba_autos_per_box} NBA auto`);
        if (fmt.ncaa_autos_per_box != null) guarantees.push(`${fmt.ncaa_autos_per_box} NCAA auto`);
        if (fmt.memorabilia_per_box != null) guarantees.push(`${fmt.memorabilia_per_box} memorabilia`);
        if (fmt.relics_per_box != null) guarantees.push(`${fmt.relics_per_box} relic`);
      }
      if (guarantees.length > 0)
        parts.push(`${label} boxes guarantee ${guarantees.join(" + ")} per box`);
    }
    if (parts.length === 0) return undefined;
    return parts.join(". ") + ". Odds shown are based on pack ratios.";
  }

  const rawBoxConfig = hasBoxConfig
    ? (JSON.parse(setRow.boxConfig!) as BoxConfigSingle | BoxConfigMulti)
    : null;

  const boxFormats: BoxFormat[] = (() => {
    if (!rawBoxConfig) return [];
    if (isMultiConfig(rawBoxConfig)) {
      const pairs = Object.entries(rawBoxConfig).map(([key, fmt]) => ({
        label: formatBoxLabel(key),
        fmt,
      }));
      const note = buildNote(pairs);
      return pairs.map(({ label, fmt }) => singleToBoxFormat(label, fmt, note));
    }
    const flat = rawBoxConfig as BoxConfigSingle;
    const note = buildNote([{ label: "Hobby", fmt: flat }]);
    return [singleToBoxFormat("Hobby", flat, note)];
  })();

  const packOddsSlotsByFormat: Record<string, PackOddsSlot[]> = {};
  if (hasPackOdds) {
    const rawOdds = JSON.parse(setRow.packOdds!);
    const firstVal = Object.values(rawOdds)[0];
    const isNestedOdds = firstVal !== null && typeof firstVal === "object";

    // Normalize odds values using shared parser
    const { normalizeOddsObj } = await import("@/lib/parseOdds");

    // Total distinct physical cards per insert set (odds pool size), via the
    // shared helper (numbered collapse by card_number; numberless count per card).
    const totalAppsByIS = new Map<number, number>();
    if (playerInsertSetIds.length > 0) {
      const ph = playerInsertSetIds.map(() => "?").join(",");
      const rows = await rawQuery.all<{ aid: number; insert_set_id: number; code: string; player_id: number }>(
        `SELECT pa.id AS aid, pa.insert_set_id, pa.card_number AS code, pa.player_id
         FROM player_appearances pa WHERE pa.insert_set_id IN (${ph})`,
        ...playerInsertSetIds
      );
      const coRows = await rawQuery.all<{ appearance_id: number; co_player_id: number }>(
        `SELECT acp.appearance_id, acp.co_player_id FROM appearance_co_players acp
         JOIN player_appearances pa ON pa.id = acp.appearance_id
         WHERE pa.insert_set_id IN (${ph})`,
        ...playerInsertSetIds
      );
      const coIds = new Map<number, number[]>();
      for (const c of coRows) {
        if (!coIds.has(c.appearance_id)) coIds.set(c.appearance_id, []);
        coIds.get(c.appearance_id)!.push(c.co_player_id);
      }
      const bySet = new Map<number, { insertSetId: number; cardNumber: string; appearanceId: number; playerId: number; coPlayerIds?: number[] }[]>();
      for (const a of rows) {
        if (!bySet.has(a.insert_set_id)) bySet.set(a.insert_set_id, []);
        bySet.get(a.insert_set_id)!.push({
          insertSetId: a.insert_set_id, cardNumber: a.code, appearanceId: a.aid,
          playerId: a.player_id, coPlayerIds: coIds.get(a.aid),
        });
      }
      for (const [isid, group] of bySet) totalAppsByIS.set(isid, countPhysicalCards(group));
    }


    function resolvePrefix(name: string, packOddsData: Record<string, number>): string {
      if (name === "Base Set") return findOddsKey("Base Set", Object.keys(packOddsData)) ?? "Base";
      const overridden = ODDS_KEY_OVERRIDES[name];
      if (overridden) return overridden;
      const found = findOddsKey(name, Object.keys(packOddsData));
      if (found) return found;
      // Prefer the subset's own name when odds keys are composed as "{name} <tier>"
      // (e.g. "Base Cards Base" / "Base Cards Refractors"); avoids collapsing a
      // "Base ..."-named subset down to bare "Base".
      if (Object.keys(packOddsData).some((k) => k.startsWith(`${name} `))) return name;
      // Base subset fallback
      if (name.startsWith("Base")) {
        if ("Base Cards" in packOddsData) return "Base Cards";
        const hasBasePrefix = Object.keys(packOddsData).some((k) => k.startsWith("Base "));
        if (hasBasePrefix) return "Base";
      }
      return name;
    }

    function buildSlots(packOddsData: Record<string, number>): PackOddsSlot[] {
      return playerInsertSets.map((is) => {
        const isAuto = is.isAutograph || autoKeywords.some((kw) => is.insertSetName.toLowerCase().includes(kw));
        const prefix = resolvePrefix(is.insertSetName, packOddsData);
        const baseDenom =
          packOddsData[prefix] ??
          packOddsData[`${prefix} Geometric`] ??
          packOddsData[`${prefix} Refractor`] ??
          packOddsData[`${prefix} Refractor Parallel`] ??
          packOddsData[`${prefix} Base`] ??
          packOddsData[`${prefix} Refractors`] ??
          null;
        return {
          insertSetName: is.insertSetName,
          playerApps: is.appearances.length,
          totalApps: totalAppsByIS.get(is.insertSetId) ?? 0,
          baseOddsDenom: baseDenom,
          isAuto,
          serializedParallels: is.parallels
            .filter((p) => p.printRun !== null)
            .map((p) => ({
              name: p.name,
              printRun: p.printRun!,
              denom:
                packOddsData[`${prefix} ${p.name}`] ??
                packOddsData[`${prefix} ${p.name} Parallel`] ??
                null,
            })),
        };
      });
    }

    if (isNestedOdds) {
      for (const [key, data] of Object.entries(rawOdds as Record<string, Record<string, unknown>>)) {
        const label = formatBoxLabel(key);
        // First pack_odds key for a given label wins (e.g. value_se before value_ea)
        if (!(label in packOddsSlotsByFormat)) {
          packOddsSlotsByFormat[label] = buildSlots(normalizeOddsObj(data));
        }
      }
    } else {
      const slots = buildSlots(normalizeOddsObj(rawOdds as Record<string, unknown>));
      for (const fmt of boxFormats) {
        packOddsSlotsByFormat[fmt.label] = slots;
      }
      if (boxFormats.length === 0) packOddsSlotsByFormat["default"] = slots;
    }
  }

  // Total auto cards for guaranteed-slot model — use the is_autograph flag so the
  // guarantee-share denominator matches the player-side numerator exactly (a
  // name-keyword filter both misses flagged auto subsets like "Havoc Marks" and
  // wrongly catches "... (Non-Autograph)").
  const totalAutoCards =
    (await rawQuery.get<{ n: number }>(
      `SELECT COUNT(*) AS n
       FROM player_appearances pa
       JOIN insert_sets i ON pa.insert_set_id = i.id
       WHERE i.set_id = ? AND i.is_autograph = 1`,
      setRow.id
    ))?.n ?? 0;

  const playerAutoCards = playerInsertSets
    .filter((is) => is.isAutograph)
    .reduce((sum, is) => sum + is.appearances.length, 0);

  // ── Other sets this player appears in ───────────────────────────────────────
  const otherSetRows = await rawQuery.all<{
    setId: number;
    setName: string;
    season: string;
    tier: string;
    uniqueCards: number;
    setSlug: string | null;
    autographs: number;
    numberedParallels: number;
  }>(
    `SELECT
       s.id AS setId, s.name AS setName, s.season, s.tier, s.slug AS setSlug,
       p.unique_cards AS uniqueCards,
       (SELECT COUNT(DISTINCT pa2.id)
        FROM player_appearances pa2
        JOIN insert_sets i2 ON i2.id = pa2.insert_set_id
        WHERE pa2.player_id = p.id
        AND (lower(i2.name) LIKE '%auto%' OR lower(i2.name) LIKE '%signature%'
             OR lower(i2.name) LIKE '%signed%' OR lower(i2.name) LIKE '%dual%'
             OR lower(i2.name) LIKE '%triple%')
       ) AS autographs,
       (SELECT COALESCE(SUM(par_cnt), 0) FROM (
         SELECT (SELECT COUNT(*) FROM parallels par WHERE par.insert_set_id = pa3.insert_set_id AND par.print_run IS NOT NULL) AS par_cnt
         FROM player_appearances pa3 WHERE pa3.player_id = p.id
       )) AS numberedParallels
     FROM players p
     JOIN sets s ON s.id = p.set_id
     WHERE p.athlete_id = (SELECT athlete_id FROM players WHERE id = ?) AND p.set_id != ?
     ORDER BY s.season DESC, s.name`,
    playerData.id,
    setId
  );

  // ── Canonical athlete (Stage 2): link up to the master page across all sets ──
  let masterHref: string | null = null;
  let masterName: string | null = null;
  try {
    const canonical = await rawQuery.get<{ slug: string; name: string; page_kind: string }>(
      `SELECT a.slug, a.name, a.page_kind FROM athletes a
       JOIN players p ON p.athlete_id = a.id WHERE p.id = ?`,
      playerData.id
    );
    if (canonical) {
      masterHref = athleteHref(canonical.page_kind, canonical.slug);
      masterName = canonical.name;
    }
  } catch { /* athletes table may not exist yet */ }

  // ── Leaderboard ─────────────────────────────────────────────────────────────
  const leaderboardRaw = await rawQuery.all<{
    id: number;
    name: string;
    slug: string | null;
    totalCards: number;
    isRookie: number;
    team: string | null;
    autographs: number;
    inserts: number;
    numberedParallels: number;
    nbaPlayerId: number | null;
    ufcImageUrl: string | null;
    mlbPlayerId: number | null;
    imageUrl: string | null;
  }>(
    `WITH team_counts AS (
       -- Per-player team frequency; empty/NULL teams excluded. Counts both direct
       -- appearances and co-subject links (co-subjects inherit the card's team).
       SELECT player_id, team, COUNT(*) AS cnt, MAX(is_base) AS is_base
       FROM (
         SELECT pa.player_id AS player_id, pa.team AS team,
                CASE WHEN i2.name = 'Base Set' THEN 1 ELSE 0 END AS is_base
         FROM player_appearances pa
         INNER JOIN players p2 ON p2.id = pa.player_id
         LEFT JOIN insert_sets i2 ON i2.id = pa.insert_set_id
         WHERE p2.set_id = ? AND pa.team IS NOT NULL AND pa.team != ''
         UNION ALL
         SELECT cp.co_player_id AS player_id, pa.team AS team,
                CASE WHEN i2.name = 'Base Set' THEN 1 ELSE 0 END AS is_base
         FROM appearance_co_players cp
         INNER JOIN player_appearances pa ON pa.id = cp.appearance_id
         INNER JOIN players p2 ON p2.id = cp.co_player_id
         LEFT JOIN insert_sets i2 ON i2.id = pa.insert_set_id
         WHERE p2.set_id = ? AND pa.team IS NOT NULL AND pa.team != ''
       )
       GROUP BY player_id, team
     ),
     team_mode AS (
       -- Most-frequent team wins; ties → base-set team, then alphabetical (deterministic).
       SELECT player_id, team FROM (
         SELECT player_id, team,
           ROW_NUMBER() OVER (
             PARTITION BY player_id ORDER BY cnt DESC, is_base DESC, team ASC
           ) AS rn
         FROM team_counts
       ) WHERE rn = 1
     ),
     player_is AS (
       SELECT DISTINCT pa.player_id, pa.insert_set_id
       FROM player_appearances pa
       INNER JOIN players p ON p.id = pa.player_id
       WHERE p.set_id = ?
     ),
     numbered AS (
       SELECT pis.player_id, COUNT(*) AS cnt
       FROM player_is pis
       INNER JOIN parallels par ON par.insert_set_id = pis.insert_set_id
       WHERE par.print_run IS NOT NULL
       GROUP BY pis.player_id
     )
     SELECT
       p.id,
       p.name,
       p.slug,
       p.unique_cards AS totalCards,
       CAST(MAX(CASE WHEN pa.is_rookie = 1 THEN 1 ELSE 0 END) AS INTEGER) AS isRookie,
       tm.team AS team,
       COUNT(DISTINCT CASE
         WHEN i.is_autograph = 1
         THEN pa.insert_set_id END) AS autographs,
       COUNT(DISTINCT CASE
         WHEN i.name != 'Base Set'
           AND i.is_autograph = 0
         THEN pa.insert_set_id END) AS inserts,
       COALESCE(n.cnt, 0) AS numberedParallels,
       p.nba_player_id AS nbaPlayerId,
       p.ufc_image_url AS ufcImageUrl,
       p.mlb_player_id AS mlbPlayerId,
       p.image_url AS imageUrl
     FROM players p
     LEFT JOIN player_appearances pa ON pa.player_id = p.id
     LEFT JOIN insert_sets i ON i.id = pa.insert_set_id
     LEFT JOIN numbered n ON n.player_id = p.id
     LEFT JOIN team_mode tm ON tm.player_id = p.id
     WHERE p.set_id = ?
     GROUP BY p.id
     ORDER BY p.unique_cards DESC`,
    setId,
    setId,
    setId,
    setId
  );

  const leaderboardEntries: LeaderboardRow[] = leaderboardRaw.map((r) => ({
    id: r.id,
    name: r.name,
    slug: r.slug,
    team: r.team,
    isRookie: r.isRookie === 1,
    totalCards: r.totalCards,
    autographs: r.autographs,
    inserts: r.inserts,
    numberedParallels: r.numberedParallels,
    nbaPlayerId: r.nbaPlayerId,
    ufcImageUrl: r.ufcImageUrl,
    mlbPlayerId: r.mlbPlayerId,
    imageUrl: r.imageUrl,
  }));

  const hasTeamData = leaderboardEntries.some((e) => e.team != null && e.team !== "");

  // ── Right sidebar stats ───────────────────────────────────────────────────
  const [cardCountRow] = await db
    .select({ count: sql<number>`cast(count(*) as integer)` })
    .from(playerAppearances)
    .where(
      insertSetIds.length > 0
        ? inArray(playerAppearances.insertSetId, insertSetIds)
        : sql`1 = 0`
    );

  const numberedParallelsResult =
    insertSetIds.length > 0
      ? ((await rawQuery.get<{ total: number }>(
          `SELECT COUNT(*) AS total FROM parallels WHERE insert_set_id IN (${insertSetIds.map(() => "?").join(",")}) AND print_run IS NOT NULL`,
          ...insertSetIds
        )) ?? { total: 0 })
      : { total: 0 };

  const statItems = [
    { label: "Card Types", value: playerData.insertSetCount ?? 0 },
    { label: "Total Cards", value: playerData.uniqueCards ?? 0 },
    { label: "Numbered", value: playerData.totalPrintRun ?? 0 },
    { label: "1/1s", value: playerData.oneOfOnes ?? 0 },
  ];

  // Build other sets data for the client
  const otherSetsForClient = otherSetRows.map((s) => ({
    id: s.setId,
    name: s.setName,
    slug: s.setSlug,
    sport: setRow.sport,
    totalCards: s.uniqueCards,
    autographs: s.autographs,
    parallels: s.numberedParallels,
  }));

  // Serialize insert sets to plain objects for client
  const plainInsertSets = playerInsertSets.map((is) => ({
    insertSetId: is.insertSetId,
    insertSetName: is.insertSetName,
    isAutograph: is.isAutograph,
    appearances: is.appearances.map((a) => ({
      cardNumber: a.cardNumber,
      team: a.team,
      isRookie: a.isRookie,
      subsetTag: a.subsetTag,
      coPlayers: a.coPlayers.map((c) => ({ id: c.id, name: c.name, slug: c.slug })),
    })),
    parallels: is.parallels.map((p) => ({ id: p.id, name: p.name, printRun: p.printRun })),
  }));

  // Compute autograph stats for the stat strip. Use the is_autograph flag as the
  // single definition (matches the leaderboard column, the card-type list, and
  // the set page's totalAutoCards) — a name-keyword net wrongly counts pure relic
  // subsets like "Real One Relics" (is_autograph=0) as autographs.
  const autoInsertSets = playerInsertSets.filter((is) => is.isAutograph);
  const athleteAutographs = autoInsertSets.reduce((sum, is) => sum + is.appearances.length, 0);
  // "Auto Parallels" counts all parallels on the player's autograph subsets — same
  // definition as the set page (no print_run filter); sets whose autos are
  // unnumbered by publication should not read 0. The "Numbered" stat covers the
  // serialized dimension separately.
  const athleteAutoParallels = autoInsertSets.reduce((sum, is) =>
    sum + is.appearances.length * is.parallels.length, 0
  );

  return (
    <AthleteDetailClient
      athleteName={playerData.name}
      athleteId={athleteId}
      athleteSlug={rawAthleteParam}
      teams={teams}
      hasRookie={hasRookie}
      nbaPlayerId={playerData.nbaPlayerId}
      ufcImageUrl={playerData.ufcImageUrl}
      mlbPlayerId={playerData.mlbPlayerId}
      imageUrl={playerImageUrl}
      setName={setRow.name}
      setSlug={rawSetParam}
      setId={setId}
      sport={setRow.sport}
      league={setRow.league ?? null}
      cardTypes={playerData.insertSetCount ?? 0}
      totalCards={playerData.uniqueCards ?? 0}
      autographs={athleteAutographs}
      autoParallels={athleteAutoParallels}
      numberedParallels={playerData.totalPrintRun ?? 0}
      oneOfOnes={playerData.oneOfOnes ?? 0}
      insertSets={plainInsertSets}
      otherSets={otherSetsForClient}
      packOddsJson={setRow.packOdds ?? null}
      boxConfigJson={setRow.boxConfig ?? null}
      epnCampaignId={process.env.EPN_CAMPAIGN_ID ?? null}
      packOddsSlotsByFormat={packOddsSlotsByFormat}
      boxFormats={boxFormats}
      totalAutoCards={totalAutoCards}
      playerAutoCards={playerAutoCards}
      hasBreakCalc={hasBoxConfig && hasPackOdds && Object.keys(packOddsSlotsByFormat).length > 0}
      entries={leaderboardEntries}
      hasTeamData={hasTeamData}
      subjectLabel={subjectLabel}
      subjectRole={subjectRole}
      teamLabel={teamLabel}
      liveBreaksEnabled={process.env.LIVE_BREAKS_ENABLED === "true"}
      masterHref={masterHref}
      masterName={masterName}
    />
  );
}
