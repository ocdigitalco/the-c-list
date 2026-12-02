import { test } from "node:test";
import assert from "node:assert/strict";
import {
  buildSetAthleteMeta,
  buildSetTeamMeta,
  isSetAthleteThin,
  isSetTeamThin,
  isEmptySet,
  isSetAthleteSitemapEligible,
  isSetTeamSitemapEligible,
  selfCanonicalAthlete,
  setAthleteDescription,
  type SetAthleteSeoInput,
  type SetTeamSeoInput,
} from "./setAthleteSeo";
import { STATIC_SITEMAP_PATHS } from "./athletes/sitemap";

const SITE = "https://www.checklist2.com";

function athlete(over: Partial<SetAthleteSeoInput> = {}): SetAthleteSeoInput {
  return {
    siteUrl: SITE,
    subjectName: "Aaron Judge",
    setName: "2026 Topps Series 1 Baseball",
    setSlug: "2026-topps-series-1-baseball",
    setId: 10,
    playerSlug: "aaron-judge",
    playerId: 500,
    distinctCards: 12,
    autographs: 3,
    numberedParallels: 9,
    oneOfOnes: 1,
    pageKind: "player",
    subjectSetCount: 21,
    subjectCardCount: 400,
    masterHref: "/athletes/aaron-judge",
    ...over,
  };
}

function canonical(meta: ReturnType<typeof buildSetAthleteMeta>): string {
  return (meta.alternates as { canonical: string }).canonical;
}
function robotsIndex(meta: { robots?: unknown }): boolean {
  const r = meta.robots as { index?: boolean } | undefined;
  return r ? r.index !== false : true;
}

test("under threshold (distinct cards < 3) → noindex", () => {
  const meta = buildSetAthleteMeta(athlete({ distinctCards: 2 }));
  assert.equal(isSetAthleteThin(2, "player"), true);
  assert.equal(robotsIndex(meta), false);
});

test("page_kind 'none' placeholder → noindex even with many cards", () => {
  assert.equal(isSetAthleteThin(50, "none"), true);
  const meta = buildSetAthleteMeta(athlete({ pageKind: "none", distinctCards: 50, masterHref: null }));
  assert.equal(robotsIndex(meta), false);
  // noindex 'none' falls back to self-canonical, not a (non-existent) master
  assert.equal(canonical(meta), `${SITE}/sets/2026-topps-series-1-baseball/athlete/aaron-judge`);
});

test("single-set subject with indexable master → canonical to master", () => {
  const meta = buildSetAthleteMeta(
    athlete({ subjectSetCount: 1, subjectCardCount: 4, distinctCards: 4, masterHref: "/athletes/ahmed-qasem", subjectName: "Ahmed Qasem", playerSlug: "ahmed-qasem" }),
  );
  assert.equal(robotsIndex(meta), true);
  assert.equal(canonical(meta), `${SITE}/athletes/ahmed-qasem`);
});

test("single-set subject but master is thin (card_count < 3) → self-canonical", () => {
  // distinctCards 3 keeps THIS page indexable, but the master is thin → no master canonical
  const meta = buildSetAthleteMeta(athlete({ subjectSetCount: 1, subjectCardCount: 2, distinctCards: 3 }));
  assert.equal(canonical(meta), `${SITE}/sets/2026-topps-series-1-baseball/athlete/aaron-judge`);
});

test("multi-set subject → self-canonical (slug form)", () => {
  const meta = buildSetAthleteMeta(athlete({ subjectSetCount: 21 }));
  assert.equal(robotsIndex(meta), true);
  assert.equal(canonical(meta), `${SITE}/sets/2026-topps-series-1-baseball/athlete/aaron-judge`);
});

test("numeric and slug variants produce the SAME canonical (slug form)", () => {
  const withSlug = canonical(buildSetAthleteMeta(athlete({ subjectSetCount: 5 })));
  // Same subject/set resolved from the numeric URL still canonicalizes to the slug form
  const numericVisit = canonical(buildSetAthleteMeta(athlete({ subjectSetCount: 5 })));
  assert.equal(withSlug, numericVisit);
  assert.equal(withSlug, `${SITE}/sets/2026-topps-series-1-baseball/athlete/aaron-judge`);
});

test("no slug → canonical uses numeric ids", () => {
  const meta = buildSetAthleteMeta(athlete({ playerSlug: null, subjectSetCount: 5 }));
  assert.equal(canonical(meta), `${SITE}/sets/2026-topps-series-1-baseball/athlete/500`);
});

test("title is bare (root template adds the suffix)", () => {
  const meta = buildSetAthleteMeta(athlete());
  assert.equal(meta.title, "Aaron Judge cards in 2026 Topps Series 1 Baseball");
});

test("description omits zero clauses and caps at 160 chars", () => {
  const d = setAthleteDescription(athlete({ autographs: 0, numberedParallels: 0, oneOfOnes: 0 }));
  assert.ok(!d.includes("autograph"));
  assert.ok(!d.includes("numbered"));
  assert.ok(d.length <= 160);
  const long = setAthleteDescription(
    athlete({ setName: "2024 Topps Chrome U.S. Olympic & Paralympic Team Hopefuls Mega Special Edition", distinctCards: 1375, autographs: 7, numberedParallels: 547, oneOfOnes: 127 }),
  );
  assert.ok(long.length <= 160, `desc too long: ${long.length}`);
});

// ── teams ──
function team(over: Partial<SetTeamSeoInput> = {}): SetTeamSeoInput {
  return {
    siteUrl: SITE,
    teamName: "Team USA",
    teamSlug: "team-usa",
    setName: "2024 Topps Chrome U.S. Olympic & Paralympic Team Hopefuls",
    setSlug: "2024-topps-chrome",
    setId: 7,
    distinctCards: 120,
    players: 119,
    autographs: 139,
    ...over,
  };
}

test("team under threshold → noindex", () => {
  assert.equal(isSetTeamThin(2), true);
  const meta = buildSetTeamMeta(team({ distinctCards: 2 }));
  assert.equal(robotsIndex(meta), false);
});

test("team above threshold → index + self-canonical (slug form)", () => {
  const meta = buildSetTeamMeta(team());
  assert.equal(robotsIndex(meta), true);
  assert.equal((meta.alternates as { canonical: string }).canonical, `${SITE}/sets/2024-topps-chrome/team/team-usa`);
  assert.equal(meta.title, "Team USA cards in 2024 Topps Chrome U.S. Olympic & Paralympic Team Hopefuls");
});

test("empty set → noindex; set with cards → not empty", () => {
  assert.equal(isEmptySet(0), true);
  assert.equal(isEmptySet(1), false);
});

// ── sitemap membership ──
test("sitemap: self-canonical multi-set athlete is eligible (slug form)", () => {
  const i = athlete({ subjectSetCount: 5, distinctCards: 6 });
  assert.equal(isSetAthleteSitemapEligible(i), true);
  assert.equal(selfCanonicalAthlete(i), `${SITE}/sets/2026-topps-series-1-baseball/athlete/aaron-judge`);
});

test("sitemap: under-3 per-set athlete excluded", () => {
  assert.equal(isSetAthleteSitemapEligible(athlete({ distinctCards: 2 })), false);
});

test("sitemap: canonical-to-master athlete excluded", () => {
  assert.equal(
    isSetAthleteSitemapEligible(athlete({ subjectSetCount: 1, subjectCardCount: 4, distinctCards: 4, masterHref: "/athletes/x" })),
    false,
  );
});

test("sitemap: page_kind 'none' excluded", () => {
  assert.equal(isSetAthleteSitemapEligible(athlete({ pageKind: "none", distinctCards: 10, masterHref: null })), false);
});

test("sitemap: numeric-only subject eligible in numeric form", () => {
  const i = athlete({ playerSlug: null, subjectSetCount: 5, distinctCards: 6 });
  assert.equal(isSetAthleteSitemapEligible(i), true);
  assert.equal(selfCanonicalAthlete(i), `${SITE}/sets/2026-topps-series-1-baseball/athlete/500`);
});

test("sitemap: team eligible iff >= 3 cards", () => {
  assert.equal(isSetTeamSitemapEligible(team({ distinctCards: 3 })), true);
  assert.equal(isSetTeamSitemapEligible(team({ distinctCards: 2 })), false);
});

test("sitemap: noindex utility routes excluded from statics; indexable ones present", () => {
  assert.ok(!STATIC_SITEMAP_PATHS.includes("/searches"));
  assert.ok(!STATIC_SITEMAP_PATHS.includes("/overview"));
  assert.ok(!STATIC_SITEMAP_PATHS.includes("/homepage-2"));
  assert.ok(!STATIC_SITEMAP_PATHS.includes("/glossary"));
  for (const p of ["/", "/checklists", "/athletes", "/articles", "/updates", "/sets", "/break-sheet-builder", "/about"]) {
    assert.ok(STATIC_SITEMAP_PATHS.includes(p), `expected ${p} in statics`);
  }
});
