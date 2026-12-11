import { rawQuery } from "@/lib/db";
import { articles } from "@/lib/articles";
import { updates } from "@/lib/updates";
import { SITE_URL } from "@/lib/setSeo";
import { countPhysicalCards, type PhysicalCardRow } from "@/lib/physicalCards";
import { athleteHref } from "./util";
import {
  isSetAthleteSitemapEligible,
  isSetTeamSitemapEligible,
  selfCanonicalAthlete,
  selfCanonicalTeam,
  teamSlugify,
  type SetAthleteSeoInput,
  type SetTeamSeoInput,
} from "@/lib/setAthleteSeo";

// Sitemap index + chunk data. The index lists one child per chunk; the chunk
// layout is produced by sitemapChunks() so the index route and the chunk route
// agree on which numeric id maps to which content. Ordering is fixed:
//   0           → statics + articles
//   1..M        → master-subject chunks (≤SITEMAP_CHUNK each)
//   M+1         → set pages (with cards)
//   M+2         → update posts
//   M+3..       → per-set athlete + team pages (only when the flag is on)
export const SITEMAP_CHUNK = 10000;

// Master-subject indexability (unchanged): page_kind != 'none' and not thin.
// `card_count` is the distinct-(subset,card_number) metric shared with the
// per-set rules via THIN_CARD_THRESHOLD (see setAthleteSeo / athletes/util).
const INDEXED_WHERE = `page_kind != 'none' AND NOT (card_count < 3 AND set_count = 1)`;

export const STATIC_SITEMAP_PATHS = [
  "/",
  "/checklists",
  "/sets",
  "/athletes",
  "/articles",
  "/updates",
  "/break-sheet-builder",
  "/resources",
  "/resources/break-hit-calculator",
  "/resources/break-sheet-builder",
  "/resources/break-simulator",
  "/resources/glossary",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/affiliate-disclosure",
  // Excluded on purpose: /searches, /overview (noindex, fix 1); /glossary,
  // /sets/topps (redirects); /homepage-2, /sets-v2, /sets-legacy (404/retired).
];

/**
 * Per-article sitemap entries for chunk 0. lastmod is the article's own
 * updatedAt ?? publishedAt (a real date, not generation time).
 */
export function articleSitemapEntries(): { path: string; lastmod: string }[] {
  return articles.map((a) => ({
    path: `/articles/${a.id}`,
    lastmod: a.updatedAt ?? a.publishedAt,
  }));
}

const KIND_SEG: Record<string, string | null> = {
  player: "athletes",
  character: "characters",
  person: "people",
  team: "teams",
  none: null,
};

export async function indexedAthleteCount(): Promise<number> {
  try {
    const row = await rawQuery.get<{ n: number }>(`SELECT COUNT(*) AS n FROM athletes WHERE ${INDEXED_WHERE}`);
    return row?.n ?? 0;
  } catch {
    return 0;
  }
}

/** Number of master-subject chunks (at least 0). */
export async function athleteChunkCount(): Promise<number> {
  const n = await indexedAthleteCount();
  return Math.ceil(n / SITEMAP_CHUNK);
}

/** Relative master-subject paths for master chunk `c` (1-based). */
export async function athleteChunkPaths(c: number): Promise<string[]> {
  if (c < 1) return [];
  let rows: { slug: string; page_kind: string }[] = [];
  try {
    rows = await rawQuery.all<{ slug: string; page_kind: string }>(
      `SELECT slug, page_kind FROM athletes WHERE ${INDEXED_WHERE} ORDER BY id LIMIT ? OFFSET ?`,
      SITEMAP_CHUNK,
      (c - 1) * SITEMAP_CHUNK
    );
  } catch {
    return [];
  }
  return rows
    .map((r) => {
      const seg = KIND_SEG[r.page_kind];
      return seg ? `/${seg}/${r.slug}` : null;
    })
    .filter((p): p is string => p != null);
}

// ─── Set pages (with cards) ──────────────────────────────────────────────────

/** Visible sets that have at least one card, as /sets/<slug|id>, with lastmod =
 * latest matching lib/updates.ts entry date, else the set's created_at, else
 * omitted. Never generation time. */
export async function setPageSitemapEntries(): Promise<{ path: string; lastmod?: string }[]> {
  let rows: { id: number; slug: string | null; created_at: string | null }[] = [];
  try {
    rows = await rawQuery.all<{ id: number; slug: string | null; created_at: string | null }>(
      `SELECT s.id AS id, s.slug AS slug, s.created_at AS created_at
       FROM sets s
       WHERE s.is_visible = 1
         AND EXISTS (SELECT 1 FROM insert_sets i
                     JOIN player_appearances pa ON pa.insert_set_id = i.id
                     WHERE i.set_id = s.id)
       ORDER BY s.id`
    );
  } catch {
    return [];
  }
  const latestUpdate = new Map<number, string>();
  for (const u of updates) {
    if (u.setId == null) continue;
    const prev = latestUpdate.get(u.setId);
    if (!prev || u.date > prev) latestUpdate.set(u.setId, u.date);
  }
  return rows.map((r) => {
    const lastmod = latestUpdate.get(r.id) ?? r.created_at ?? undefined;
    return { path: `/sets/${r.slug ?? r.id}`, lastmod: lastmod || undefined };
  });
}

// ─── Update posts ────────────────────────────────────────────────────────────

export function updateSitemapEntries(): { path: string; lastmod: string }[] {
  return updates.map((u) => ({ path: `/updates/${u.id}`, lastmod: u.date }));
}

// ─── Per-set athlete + team pages (flagged) ──────────────────────────────────

/** The flag that gates whether the ~16k on-demand per-set pages are listed. Off
 * by default so a crawl isn't invited before Vercel usage is reviewed. */
export function setSubjectsEnabled(): boolean {
  return process.env.SITEMAP_INCLUDE_SET_SUBJECTS === "true";
}

/**
 * Relative canonical paths of every per-set athlete and team page that is 200 +
 * index + self-canonical. Membership + URL come from the setAthleteSeo helpers
 * (no second copy of the logic). Two set-based queries only — no per-URL query.
 * Deterministic order: athletes by player id, then teams by (set id, team).
 */
/**
 * One pass over every appearance (+ co-player links) → distinct physical cards
 * per player and per (set, team), both via the shared physical-card helper.
 * Team key is `${setId}\0${team}`.
 */
async function physicalCardCountMaps(): Promise<{ byPlayer: Map<number, number>; byTeam: Map<string, number> }> {
  const byPlayer = new Map<number, number>();
  const byTeam = new Map<string, number>();
  let appRows: { aid: number; player_id: number; insert_set_id: number; code: string; team: string | null; set_id: number; is_visible: number }[] = [];
  let coRows: { appearance_id: number; co_player_id: number }[] = [];
  try {
    appRows = await rawQuery.all(
      `SELECT pa.id AS aid, pa.player_id, pa.insert_set_id, pa.card_number AS code, pa.team,
              i.set_id AS set_id, s.is_visible
       FROM player_appearances pa
       JOIN insert_sets i ON i.id = pa.insert_set_id
       JOIN sets s ON s.id = i.set_id`
    );
    coRows = await rawQuery.all(`SELECT appearance_id, co_player_id FROM appearance_co_players`);
  } catch {
    return { byPlayer, byTeam };
  }
  const coIds = new Map<number, number[]>();
  for (const c of coRows) {
    if (!coIds.has(c.appearance_id)) coIds.set(c.appearance_id, []);
    coIds.get(c.appearance_id)!.push(c.co_player_id);
  }
  const playerRows = new Map<number, PhysicalCardRow[]>();
  const teamRows = new Map<string, PhysicalCardRow[]>();
  for (const a of appRows) {
    const row: PhysicalCardRow = {
      insertSetId: a.insert_set_id, cardNumber: a.code, appearanceId: a.aid,
      playerId: a.player_id, coPlayerIds: coIds.get(a.aid),
    };
    if (!playerRows.has(a.player_id)) playerRows.set(a.player_id, []);
    playerRows.get(a.player_id)!.push(row);
    if (a.is_visible && a.team && a.team !== "") {
      const k = `${a.set_id}\u0000${a.team}`;
      if (!teamRows.has(k)) teamRows.set(k, []);
      teamRows.get(k)!.push(row);
    }
  }
  for (const [pid, rows] of playerRows) byPlayer.set(pid, countPhysicalCards(rows));
  for (const [k, rows] of teamRows) byTeam.set(k, countPhysicalCards(rows));
  return { byPlayer, byTeam };
}

export async function subjectSitemapPaths(): Promise<string[]> {
  const paths: string[] = [];

  // Distinct physical cards per player and per (set, team), via the shared
  // helper — no SQL copy of the card-identity logic. One pass over every
  // appearance (+ co-player links) builds both maps.
  const { byPlayer: dcByPlayer, byTeam: dcByTeam } = await physicalCardCountMaps();

  let aRows: {
    playerId: number; playerSlug: string | null; setId: number; setSlug: string | null;
    pageKind: string; setCount: number; cardCount: number; masterSlug: string | null;
  }[] = [];
  try {
    aRows = await rawQuery.all(
      `SELECT p.id AS playerId, p.slug AS playerSlug, p.set_id AS setId, s.slug AS setSlug,
              a.page_kind AS pageKind, a.set_count AS setCount, a.card_count AS cardCount,
              a.slug AS masterSlug
       FROM players p
       JOIN sets s ON s.id = p.set_id
       JOIN athletes a ON a.id = p.athlete_id
       WHERE s.is_visible = 1
       ORDER BY p.id`
    );
  } catch {
    aRows = [];
  }
  for (const r of aRows) {
    const input: SetAthleteSeoInput = {
      siteUrl: SITE_URL, subjectName: "", setName: "",
      setSlug: r.setSlug, setId: r.setId, playerSlug: r.playerSlug, playerId: r.playerId,
      distinctCards: dcByPlayer.get(r.playerId) ?? 0, autographs: 0, numberedParallels: 0, oneOfOnes: 0,
      pageKind: r.pageKind, subjectSetCount: r.setCount, subjectCardCount: r.cardCount,
      masterHref: r.masterSlug ? athleteHref(r.pageKind, r.masterSlug) : null,
    };
    if (isSetAthleteSitemapEligible(input)) {
      paths.push(selfCanonicalAthlete(input).slice(SITE_URL.length));
    }
  }

  let tRows: { setId: number; setSlug: string | null; team: string }[] = [];
  try {
    tRows = await rawQuery.all(
      `SELECT DISTINCT s.id AS setId, s.slug AS setSlug, pa.team AS team
       FROM player_appearances pa
       JOIN insert_sets i ON i.id = pa.insert_set_id
       JOIN sets s ON s.id = i.set_id
       WHERE pa.team IS NOT NULL AND pa.team != '' AND s.is_visible = 1
       ORDER BY s.id, pa.team`
    );
  } catch {
    tRows = [];
  }
  for (const r of tRows) {
    const input: SetTeamSeoInput = {
      siteUrl: SITE_URL, teamName: r.team, teamSlug: teamSlugify(r.team),
      setName: "", setSlug: r.setSlug, setId: r.setId,
      distinctCards: dcByTeam.get(`${r.setId}\u0000${r.team}`) ?? 0, players: 0, autographs: 0,
    };
    if (isSetTeamSitemapEligible(input)) {
      paths.push(selfCanonicalTeam(input).slice(SITE_URL.length));
    }
  }

  return paths;
}

// ─── Chunk layout (shared by index + chunk routes) ───────────────────────────

export type SitemapChunk =
  | { kind: "static" }
  | { kind: "masters"; part: number }
  | { kind: "sets" }
  | { kind: "updates" }
  | { kind: "subjects"; part: number };

export async function sitemapChunks(): Promise<SitemapChunk[]> {
  const chunks: SitemapChunk[] = [{ kind: "static" }];
  const masterParts = await athleteChunkCount();
  for (let i = 1; i <= masterParts; i++) chunks.push({ kind: "masters", part: i });
  chunks.push({ kind: "sets" });
  chunks.push({ kind: "updates" });
  if (setSubjectsEnabled()) {
    const total = (await subjectSitemapPaths()).length;
    const parts = Math.max(1, Math.ceil(total / SITEMAP_CHUNK));
    for (let i = 1; i <= parts; i++) chunks.push({ kind: "subjects", part: i });
  }
  return chunks;
}

export interface SitemapEntry {
  path: string;
  freq: string;
  lastmod?: string;
  /** Omit the <lastmod> tag entirely (never emit generation time). */
  noLastmod?: boolean;
}

export async function chunkEntries(desc: SitemapChunk): Promise<SitemapEntry[]> {
  switch (desc.kind) {
    case "static":
      return [
        ...STATIC_SITEMAP_PATHS.map((p) => ({ path: p, freq: "daily" as const })),
        ...articleSitemapEntries().map((a) => ({ path: a.path, freq: "weekly", lastmod: a.lastmod })),
      ];
    case "masters": {
      const paths = await athleteChunkPaths(desc.part);
      return paths.map((p) => ({ path: p, freq: "weekly" }));
    }
    case "sets":
      return (await setPageSitemapEntries()).map((e) => ({
        path: e.path,
        freq: "weekly",
        ...(e.lastmod ? { lastmod: e.lastmod } : { noLastmod: true }),
      }));
    case "updates":
      return updateSitemapEntries().map((e) => ({ path: e.path, freq: "weekly", lastmod: e.lastmod }));
    case "subjects": {
      const all = await subjectSitemapPaths();
      const slice = all.slice((desc.part - 1) * SITEMAP_CHUNK, desc.part * SITEMAP_CHUNK);
      return slice.map((p) => ({ path: p, freq: "weekly", noLastmod: true }));
    }
  }
}

export function xmlEscape(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
