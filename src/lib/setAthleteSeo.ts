/**
 * Pure SEO builders for the per-set athlete (`/sets/[id]/athlete/[athleteId]`)
 * and per-set team (`/sets/[id]/team/[teamSlug]`) pages.
 *
 * No DB access — callers load the data (via a React-cached loader on the page)
 * and pass plain values here, so these functions are deterministic and unit
 * testable. The thin-content threshold is the shared THIN_CARD_THRESHOLD; a
 * "card" is one distinct (subset, card_number) appearance (parallels not
 * recounted), the same metric the master pages use.
 */
import type { Metadata } from "next";
import { THIN_CARD_THRESHOLD } from "@/lib/athletes/util";

const DESC_MAX = 160;

function n(x: number): string {
  return x.toLocaleString("en-US");
}

function plural(x: number, word: string): string {
  return `${n(x)} ${word}${x === 1 ? "" : "s"}`;
}

/** "a", "a and b", "a, b, and c" */
function joinList(items: string[]): string {
  if (items.length <= 1) return items[0] ?? "";
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

/** Pick the first tier that fits DESC_MAX, else the shortest tier. */
function fit(tiers: string[]): string {
  return tiers.find((t) => t.length <= DESC_MAX) ?? tiers[tiers.length - 1];
}

// ─── Per-set athlete page ────────────────────────────────────────────────────

export interface SetAthleteSeoInput {
  siteUrl: string;
  subjectName: string;
  setName: string;
  setSlug: string | null;
  setId: number;
  playerSlug: string | null;
  playerId: number;
  /** Distinct (subset, card_number) appearances in THIS set. */
  distinctCards: number;
  /** Distinct autograph (subset, card_number) appearances in this set. */
  autographs: number;
  /** Count of serially-numbered parallel versions of this subject's cards. */
  numberedParallels: number;
  oneOfOnes: number;
  /** Subject's canonical page_kind (player/character/person/team/none). */
  pageKind: string;
  /** athletes.set_count — how many sets the subject appears in. */
  subjectSetCount: number;
  /** athletes.card_count — distinct cards across all the subject's sets. */
  subjectCardCount: number;
  /** athleteHref(pageKind, masterSlug) — null for page_kind 'none'. */
  masterHref: string | null;
}

/** A per-set athlete page is thin (noindex) when it is a `none`-kind placeholder
 * (Team Card, event, insert title …) OR has fewer than THIN_CARD_THRESHOLD
 * distinct cards in this set. */
export function isSetAthleteThin(distinctCards: number, pageKind: string): boolean {
  return pageKind === "none" || distinctCards < THIN_CARD_THRESHOLD;
}

/** Self-canonical URL (slug form when a slug exists — numeric and slug URLs thus
 * share one canonical) with no query string. */
export function selfCanonicalAthlete(i: SetAthleteSeoInput): string {
  return `${i.siteUrl}/sets/${i.setSlug ?? i.setId}/athlete/${i.playerSlug ?? i.playerId}`;
}

/** Canonical for an indexable per-set athlete page: the master page when the
 * subject appears in exactly one set and that master is itself indexable;
 * otherwise self (slug form). Thin/noindex pages get a self-canonical. */
export function canonicalForAthlete(i: SetAthleteSeoInput): string {
  const masterIndexable =
    i.pageKind !== "none" && i.subjectCardCount >= THIN_CARD_THRESHOLD;
  if (
    !isSetAthleteThin(i.distinctCards, i.pageKind) &&
    i.subjectSetCount === 1 &&
    masterIndexable &&
    i.masterHref
  ) {
    return `${i.siteUrl}${i.masterHref}`;
  }
  return selfCanonicalAthlete(i);
}

/** Sitemap membership for a per-set athlete page: it must be HTTP 200, indexable,
 * and self-canonical. Derived from the SAME helpers that drive robots + canonical
 * so the two cannot drift: noindex pages are out, and pages that canonicalise to a
 * master page are out (their canonical is not themselves). */
export function isSetAthleteSitemapEligible(i: SetAthleteSeoInput): boolean {
  if (isSetAthleteThin(i.distinctCards, i.pageKind)) return false;
  return canonicalForAthlete(i) === selfCanonicalAthlete(i);
}

export function setAthleteDescription(i: SetAthleteSeoInput): string {
  const clauses: string[] = [];
  if (i.autographs > 0) clauses.push(plural(i.autographs, "autograph"));
  if (i.numberedParallels > 0) clauses.push(`${n(i.numberedParallels)} numbered parallels`);
  if (i.oneOfOnes > 0) clauses.push(plural(i.oneOfOnes, "one-of-one"));
  const lead = `${i.subjectName} has ${plural(i.distinctCards, "card")} in ${i.setName}`;
  const body = clauses.length ? `${lead}: ${joinList(clauses)}.` : `${lead}.`;
  return fit([`${body} See every card, parallel and pack odds.`, body, `${lead}.`]);
}

export function buildSetAthleteMeta(i: SetAthleteSeoInput): Metadata {
  const title = `${i.subjectName} cards in ${i.setName}`;
  const description = setAthleteDescription(i);
  const canonical = canonicalForAthlete(i);
  const meta: Metadata = {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title: `${title} | Checklist²`,
      description,
      url: canonical,
      type: "profile",
      siteName: "Checklist²",
    },
    twitter: { card: "summary", title, description },
  };
  if (isSetAthleteThin(i.distinctCards, i.pageKind)) {
    meta.robots = { index: false, follow: true };
  }
  return meta;
}

// ─── Per-set team page ───────────────────────────────────────────────────────

export interface SetTeamSeoInput {
  siteUrl: string;
  teamName: string;
  teamSlug: string;
  setName: string;
  setSlug: string | null;
  setId: number;
  /** Distinct (subset, card_number) appearances for this team in this set. */
  distinctCards: number;
  players: number;
  autographs: number;
}

export function isSetTeamThin(distinctCards: number): boolean {
  return distinctCards < THIN_CARD_THRESHOLD;
}

/** Slug form of a team name for /sets/[id]/team/[teamSlug]. This is the exact
 * function the team route uses to resolve + canonicalise, so the sitemap URL it
 * produces equals the page's canonical. */
export function teamSlugify(text: string): string {
  return text.toLowerCase().replace(/[^\w\s-]/g, "").replace(/[\s_]+/g, "-").replace(/-+/g, "-").trim();
}

/** Sitemap membership for a per-set team page: 200 + index + self-canonical.
 * Team pages are always self-canonical, so this is just the not-thin test. */
export function isSetTeamSitemapEligible(i: SetTeamSeoInput): boolean {
  return !isSetTeamThin(i.distinctCards);
}

export function selfCanonicalTeam(i: SetTeamSeoInput): string {
  return `${i.siteUrl}/sets/${i.setSlug ?? i.setId}/team/${i.teamSlug}`;
}

export function setTeamDescription(i: SetTeamSeoInput): string {
  const lead = `${i.teamName} in ${i.setName}: ${plural(i.players, "player")} across ${plural(i.distinctCards, "card")}`;
  const withAutos = i.autographs > 0 ? `${lead}, including ${plural(i.autographs, "autograph")}.` : `${lead}.`;
  return fit([`${withAutos} See the full team checklist, parallels and pack odds.`, withAutos, `${lead}.`]);
}

export function buildSetTeamMeta(i: SetTeamSeoInput): Metadata {
  const title = `${i.teamName} cards in ${i.setName}`;
  const description = setTeamDescription(i);
  const canonical = selfCanonicalTeam(i);
  const meta: Metadata = {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title: `${title} | Checklist²`,
      description,
      url: canonical,
      type: "website",
      siteName: "Checklist²",
    },
    twitter: { card: "summary", title, description },
  };
  if (isSetTeamThin(i.distinctCards)) {
    meta.robots = { index: false, follow: true };
  }
  return meta;
}

// ─── Set page (empty-shell) ──────────────────────────────────────────────────

/** An empty set page (zero cards) stays 200 and listed, but is noindex,follow. */
export function isEmptySet(totalCards: number): boolean {
  return totalCards === 0;
}
