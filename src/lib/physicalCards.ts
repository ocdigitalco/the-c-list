/**
 * Single source of truth for "how many distinct physical cards" a set of
 * appearances represents. Every distinct-card count in the app derives from
 * this helper — no count site keeps its own copy of the logic.
 *
 * A physical card is identified by:
 *   • a NUMBERED card  → (insert_set_id, card_number). Multi-subject cards
 *     (duals/triples) share one card_number, so their rows collapse to one card.
 *   • a NUMBERLESS card (empty card_number) → its co-player-connected group.
 *     A single-subject numberless row is its own card (keyed by appearance id);
 *     a genuine numberless multi-subject card, whose rows are linked by explicit
 *     co_player relationships, collapses to one card because every row on it
 *     yields the same sorted member-id set.
 *
 * Co-player links are only consulted for numberless rows: numbered multi-subject
 * cards already collapse via their shared card_number, which is the reliable
 * signal. (Numberless co-player links must come only from explicit co_players
 * arrays — never from grouping on an empty card_number; see buildCoPlayerLinks.)
 */
export interface PhysicalCardRow {
  insertSetId: number;
  cardNumber: string | null;
  /** Unique id of this appearance row — the fallback identity for a lone numberless card. */
  appearanceId: number;
  /** This appearance's own player id (optional; only used to group numberless multi-subject rows). */
  playerId?: number;
  /** Player ids of co-subjects on the same card (optional; empty/absent for single-subject cards). */
  coPlayerIds?: number[];
}

/** Members of a numberless card: this row's player plus its co-subjects, de-duped. */
function numberlessMemberKey(row: PhysicalCardRow): string {
  const ids: number[] = [];
  if (typeof row.playerId === "number") ids.push(row.playerId);
  for (const id of row.coPlayerIds ?? []) if (typeof id === "number") ids.push(id);
  if (ids.length > 1) {
    return [...new Set(ids)].sort((a, b) => a - b).join(",");
  }
  // Single-subject (or unknown members): each such row is its own physical card.
  return `a${row.appearanceId}`;
}

/** Stable key identifying the one physical card this appearance belongs to. */
export function physicalCardKey(row: PhysicalCardRow): string {
  const cn = (row.cardNumber ?? "").trim();
  if (cn !== "") return `${row.insertSetId}#${cn}`;
  return `${row.insertSetId}#∅#${numberlessMemberKey(row)}`;
}

/** Number of distinct physical cards among the given appearances. */
export function countPhysicalCards(rows: Iterable<PhysicalCardRow>): number {
  const keys = new Set<string>();
  for (const r of rows) keys.add(physicalCardKey(r));
  return keys.size;
}
