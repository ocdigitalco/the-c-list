/**
 * Card-type tab membership — the pure rule shared by the set page and its unit
 * test. Membership is driven by the explicit insert_sets flags
 * (is_base / is_autograph / is_relic / is_booklet), in display order.
 *
 * A subset whose name is in `excludeNames` (a featured-tab subset, see
 * setFeatureTabs.ts) is pulled out of every default card tab so it renders only
 * in its featured tab and no card appears in two tabs.
 */
export const CARD_TAB_ORDER = ["Base Cards", "Insert Cards", "Relic Cards", "Autograph Cards", "Booklets"] as const;
export type CardTab = (typeof CARD_TAB_ORDER)[number];

export interface TabSubset {
  name: string;
  isBase: boolean;
  isAutograph: boolean;
  isRelic: boolean;
  isBooklet: boolean;
}

export function subsetInTab(s: TabSubset, tab: CardTab, excludeNames?: Set<string>): boolean {
  if (excludeNames?.has(s.name)) return false;
  switch (tab) {
    case "Base Cards": return s.isBase;
    case "Autograph Cards": return s.isAutograph;
    case "Relic Cards": return s.isRelic && !s.isAutograph;
    case "Booklets": return s.isBooklet;
    case "Insert Cards": return !s.isBase && !s.isAutograph && !s.isRelic && !s.isBooklet;
    default: return false;
  }
}
