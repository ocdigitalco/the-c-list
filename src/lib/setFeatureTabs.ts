/**
 * Per-set "featured tab": a small, generic mechanism for pulling one or more
 * subsets out of their default card tab and into a dedicated tab (placed right
 * after Overview) with its own heading, intro and image grid, followed by the
 * subset's normal checklist.
 *
 * Keyed by set slug. A set with no entry renders exactly as before — nothing in
 * SetDetailClient changes unless `featureTabFor(slug)` returns a config.
 *
 * `images[].subject` must match a player name on one of the tab's subsets so the
 * grid can link each image to that player's page within the set; `file` is a
 * public path (a gallery image or the set cover).
 */
export interface FeatureTabImage {
  /** Public path to the card image (gallery file or set cover). */
  file: string;
  /** Player name — matched to a subset card to build the in-set athlete link. */
  subject: string;
}

export interface FeatureTabConfig {
  /** Tab label + count, e.g. "Debut Patches". */
  label: string;
  /** Subsets rendered only in this tab (removed from their default card tab). */
  subsetNames: string[];
  /** Two-sentence intro shown under the heading. */
  intro: string;
  /** Captioned, linked image grid shown above the checklist. */
  images: FeatureTabImage[];
}

const GALLERY = (n: number) =>
  `/sets/cards/2026-topps-chrome-update-series-baseball/2026-topps-chrome-update-series-baseball-${n}.jpg`;

export const SET_FEATURE_TABS: Record<string, FeatureTabConfig> = {
  "2026-topps-chrome-update-series-baseball": {
    label: "Debut Patches",
    subsetNames: ["MLB Debut Patch Autographs"],
    intro:
      "Each MLB Rookie Debut Patch Autograph is a one of one that pairs a rookie's on-card signature with the MLB Debut patch from the jersey he wore in his first big-league game. All 197 are redemption cards, the most sought-after pulls in the set.",
    images: [
      // McGonigle's card is the set cover (the gallery copy was a byte-duplicate),
      // so this image reuses the cover path.
      { file: "/sets/2026-topps-chrome-update-series-baseball.jpg", subject: "Kevin McGonigle" },
      { file: GALLERY(6), subject: "Cam Schlittler" },
      { file: GALLERY(8), subject: "Sal Stewart" },
      { file: GALLERY(9), subject: "Jacob Misiorowski" },
      { file: GALLERY(11), subject: "JJ Wetherholt" },
      { file: GALLERY(14), subject: "Munetaka Murakami" },
      { file: GALLERY(15), subject: "Chase Burns" },
      { file: GALLERY(17), subject: "Nolan McLean" },
      { file: GALLERY(18), subject: "Bryce Eldridge" },
    ],
  },
};

/** The featured-tab config for a set slug, or null when the set has none. */
export function featureTabFor(slug?: string | null): FeatureTabConfig | null {
  if (!slug) return null;
  return SET_FEATURE_TABS[slug] ?? null;
}
