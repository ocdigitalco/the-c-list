/**
 * Derivation of co-player links from appearances that share a card.
 *
 * Two appearances belong to the same multi-subject card only when they share a
 * NUMBERED (insert_set_id, card_number). Numberless cards (empty card_number)
 * are NEVER grouped here: every numberless row in an insert set would otherwise
 * share the one empty key and get cross-linked into a bogus clique. Links for
 * numberless cards must come only from explicit co_players data.
 */
export interface CoPlayerAppearance {
  id: number;
  insertSetId: number;
  cardNumber: string | null;
  playerId: number;
}

export interface CoPlayerLink {
  appearanceId: number;
  coPlayerId: number;
}

/** Bidirectional co-player links for every numbered card shared by ≥2 appearances. */
export function coPlayerLinkPairs(appearances: CoPlayerAppearance[]): CoPlayerLink[] {
  const groups = new Map<string, CoPlayerAppearance[]>();
  for (const a of appearances) {
    const cn = (a.cardNumber ?? "").trim();
    if (cn === "") continue; // numberless cards are never grouped by card_number
    const key = `${a.insertSetId}:${cn}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(a);
  }
  const links: CoPlayerLink[] = [];
  for (const group of groups.values()) {
    if (group.length < 2) continue;
    for (const a of group) {
      for (const other of group) {
        if (other.id === a.id) continue;
        links.push({ appearanceId: a.id, coPlayerId: other.playerId });
      }
    }
  }
  return links;
}
