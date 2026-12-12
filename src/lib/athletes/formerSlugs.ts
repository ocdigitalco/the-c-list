/**
 * Former athlete slugs — keep an absorbed subject's old URL working after a merge.
 *
 * When the review queue merges two spellings of a subject (build-athletes.ts),
 * the athletes table keeps ONE canonical slug and drops the loser. If the loser
 * had a *disambiguated* slug — a kebab collision resolved as `<slug>-<sport>`
 * (e.g. "cj-kayfus-baseball"), or a distinct spelling whose kebab differs from
 * the canonical (e.g. "vladimir-guerrero-sr") — that old URL now 404s, because
 * the alias fallback in util.ts only matches when `slugify(name) === slug` and
 * never reproduces the collision suffix.
 *
 * This module records those former slugs so the four subject routes can 308 them
 * to the canonical subject's correct route. `deriveFormerSlugs` is the single
 * rule shared by the CSV seed, build-athletes' auto-append, and the unit tests,
 * so all three always agree. The runtime lookup reads a build-time generated map
 * (src/generated/formerAthleteSlugs.json) — no per-request file read.
 */
import { athleteHref } from "./util";
import GENERATED from "@/generated/formerAthleteSlugs.json";

/** kebab used by build-athletes.ts for slug assignment. MUST stay byte-identical
 * to the `kebab()` there (collision suffixes depend on it). Differs from
 * `slugify()`: strips periods/apostrophes rather than turning them into dashes. */
export function athleteKebab(name: string): string {
  return name
    .replace(/ё/g, "e")
    .replace(/Ё/g, "E")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/['’.]/g, "")
    .replace(/&/g, " and ")
    .replace(/"/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export interface DeriveAthleteRow {
  slug: string;
  name: string;
  sport: string;
  pageKind: string;
  aliases: string[];
}

export interface FormerSlug {
  oldSlug: string;
  canonicalSlug: string;
  pageKind: string;
  reason: string;
}

/**
 * The stable, order-independent former-slug rule. For each athlete:
 *   - if ≥2 of its distinct names kebab to the canonical slug, the first
 *     collision form `<slug>-<kebab(sport)>` was a lost disambiguated slug;
 *   - any distinct name whose kebab differs from the canonical slug is a lost
 *     standalone slug.
 * Candidates equal to the canonical slug are dropped (nothing to redirect).
 * A candidate equal to a LIVE canonical slug (some other athlete owns it) is
 * dropped — it was never this subject's slug. A candidate produced for two or
 * more different canonicals is ambiguous and dropped. Deliberately omits the
 * unstable higher-order collision forms (`-2`, `-3`, …) whose exact string
 * depends on build order and cannot be asserted as a historical URL.
 */
export function deriveFormerSlugs(athletes: DeriveAthleteRow[]): FormerSlug[] {
  const liveSlugs = new Set(athletes.map((a) => a.slug));
  const byOld = new Map<string, FormerSlug[]>();

  for (const a of athletes) {
    const S = a.slug;
    const sport = athleteKebab(a.sport);
    const names = Array.from(new Set([a.name, ...a.aliases]));
    const collisionCount = names.filter((n) => athleteKebab(n) === S).length;

    const cands = new Map<string, string>(); // oldSlug -> reason
    if (collisionCount >= 2 && sport) {
      const c = `${S}-${sport}`;
      if (c !== S) cands.set(c, "merge-collision");
    }
    for (const n of names) {
      const k = athleteKebab(n);
      if (k && k !== S && !cands.has(k)) cands.set(k, "absorbed-spelling");
    }
    for (const [oldSlug, reason] of cands) {
      const list = byOld.get(oldSlug) ?? [];
      list.push({ oldSlug, canonicalSlug: S, pageKind: a.pageKind, reason });
      byOld.set(oldSlug, list);
    }
  }

  const out: FormerSlug[] = [];
  for (const [oldSlug, list] of byOld) {
    if (liveSlugs.has(oldSlug)) continue; // another athlete owns this slug
    const canons = new Set(list.map((f) => f.canonicalSlug));
    if (canons.size > 1) continue; // ambiguous: maps to multiple subjects
    out.push(list[0]);
  }
  out.sort((x, y) => x.oldSlug.localeCompare(y.oldSlug));
  return out;
}

/** Guard for build-athletes: a recorded former slug must never also be a live
 * canonical slug. Throws a clear, actionable message if one is (a new athlete
 * claimed a retired slug). */
export function assertNoFormerSlugClash(formerSlugs: Iterable<string>, liveSlugs: Set<string>): void {
  const clashes: string[] = [];
  for (const old of formerSlugs) if (liveSlugs.has(old)) clashes.push(old);
  if (clashes.length) {
    throw new Error(
      `athlete-former-slugs.csv clash: ${clashes.length} former slug(s) are now live canonical athlete slugs: ` +
        `${clashes.join(", ")}. A new athlete has taken a retired slug. Resolve by renaming the new athlete ` +
        `(explicit slug in the review-queue note) or removing the stale former-slug row.`,
    );
  }
}

// ── Runtime lookup (build-time generated map; no fs at request time) ──────────
type GeneratedEntry = { canonicalSlug: string; pageKind: string };
const MAP = GENERATED as Record<string, GeneratedEntry>;

/** The canonical route href for a former slug, or null if it is not a former
 * slug. Consulted by the subject routes BEFORE the alias fallback. */
export function formerSlugHref(slug: string): string | null {
  const hit = MAP[slug];
  return hit ? athleteHref(hit.pageKind, hit.canonicalSlug) : null;
}
