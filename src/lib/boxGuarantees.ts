/**
 * The box_config per-box *hit-guarantee* keys the app actually reads — the
 * autograph / relic / memorabilia counts that surface in BoxConfigTable's
 * per-box cell, the Break Hit Calculator's guaranteed-auto model and box note,
 * and the set/athlete box summaries.
 *
 * This is the single source of truth. `BoxConfigSingle` derives its guarantee
 * fields from it (so the type and this list cannot drift), and `post-seed.ts`
 * calls `findUnreadBoxGuaranteeKeys()` to fail any seed whose box_config writes
 * a guarantee key outside this list (a dead key no code would surface).
 *
 * Convention: `autos_per_box` counts every autographed card per box (plain
 * autographs and autograph relics together); `relics_per_box` counts
 * non-autographed relic / memorabilia cards; a set uses `relics_per_box` or
 * `memorabilia_per_box`, never both; "A or B" guarantees keep their `autos_or_*`
 * key. The human breakdown lives in `notes`.
 */
export const READ_BOX_GUARANTEE_KEYS = [
  "autos_per_box",
  "autos_or_memorabilia_per_box",
  "autos_or_relics_per_box",
  "autos_or_auto_relics_per_box",
  "nba_autos_per_box",
  "ncaa_autos_per_box",
  "relics_per_box",
  "memorabilia_per_box",
] as const;

export type ReadBoxGuaranteeKey = (typeof READ_BOX_GUARANTEE_KEYS)[number];

const READ_SET: ReadonlySet<string> = new Set(READ_BOX_GUARANTEE_KEYS);

/**
 * A box_config key names a per-box hit guarantee when it mentions an autograph,
 * relic, memorabilia or patch. Descriptive per-box counts (parallels, inserts,
 * refractors, base cards) and structural keys (cards_per_pack, packs_per_box,
 * boxes_per_case, notes, …) never match this.
 */
const HIT_KEY_RE = /auto|relic|memorabilia|patch/i;

export interface UnreadGuaranteeKey {
  format: string;
  key: string;
  value: unknown;
}

/**
 * Scan a box_config (JSON string or object; single- or multi-format) for
 * hit-guarantee keys that are not in READ_BOX_GUARANTEE_KEYS — i.e. autograph /
 * relic / memorabilia / patch counts that no app code reads. Returns one entry
 * per offending (format, key); empty when the box_config is clean or absent.
 */
export function findUnreadBoxGuaranteeKeys(boxConfig: unknown): UnreadGuaranteeKey[] {
  if (boxConfig == null) return [];
  let cfg: Record<string, unknown>;
  if (typeof boxConfig === "string") {
    try {
      cfg = JSON.parse(boxConfig);
    } catch {
      return [];
    }
  } else if (typeof boxConfig === "object") {
    cfg = boxConfig as Record<string, unknown>;
  } else {
    return [];
  }

  const isMulti = Object.values(cfg).some((v) => v != null && typeof v === "object");
  const formats: [string, Record<string, unknown>][] = isMulti
    ? (Object.entries(cfg).filter(([, v]) => v != null && typeof v === "object") as [
        string,
        Record<string, unknown>,
      ][])
    : [["(single)", cfg]];

  const out: UnreadGuaranteeKey[] = [];
  for (const [format, fmt] of formats) {
    for (const [key, value] of Object.entries(fmt)) {
      if (HIT_KEY_RE.test(key) && !READ_SET.has(key)) {
        out.push({ format, key, value });
      }
    }
  }
  return out;
}
