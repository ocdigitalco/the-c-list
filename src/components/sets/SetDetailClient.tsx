"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import type { LeaderboardRow } from "./types";
import { countPhysicalCards } from "@/lib/physicalCards";
import { getNBAHeadshotUrl } from "@/lib/nba-headshot";
import { getUFCHeadshotUrl } from "@/lib/ufc-headshot";
import { getMLBHeadshotUrl } from "@/lib/mlb-headshot";
import { trackEvent } from "@/lib/trackEvent";
import { trackEvent as trackGaEvent } from "@/lib/analytics";
import { normalizeOddsObj, denomToDisplay } from "@/lib/parseOdds";
import { type BreakSheetPlayer } from "@/components/BreakSheetModal";
import { BreakSheetLink } from "@/components/BreakSheetLink";
import type { CardGalleryImage } from "@/lib/cardGallery";
import type { FeatureTabConfig } from "@/lib/setFeatureTabs";
import { CARD_TAB_ORDER, type CardTab, subsetInTab } from "@/lib/subsetTabs";
import { SetOddsAlertForm } from "@/components/SetOddsAlertForm";
import { getTeamLogo } from "@/lib/utils/teamLogo";
import { findOddsKey } from "@/lib/oddsUtils";
import { label as fmtBoxLabel, ODDS_FORMAT_PREFERENCE } from "@/lib/boxLabels";
import { SubsetCard } from "./SubsetCard";
import { snapTabContentBelowSticky } from "@/lib/mobileTabScroll";
import { BoxConfigTable } from "./BoxConfigTable";
import { LastSoldControl } from "./LastSoldControl";
import { SealedBoxOffers, type SealedBoxData } from "./SealedBoxOffers";
import { LiveBreaksSet } from "./LiveBreaks";
import { ParallelTable, type ParallelRowData } from "./ParallelTable";

// ─── Types & Constants ─────────────────────────────────────────────────────────

type Tab = string;
type SortKey = "totalCards" | "autographs" | "inserts" | "numberedParallels";

// Card-type tabs + membership rule live in @/lib/subsetTabs (pure + unit-tested).
const SORT_CHIPS: { key: SortKey; label: string }[] = [
  { key: "totalCards", label: "Total Cards" },
  { key: "autographs", label: "Autographs" },
  { key: "inserts", label: "Inserts" },
  { key: "numberedParallels", label: "Numbered" },
];

const FONT_DISPLAY = "var(--cl-font-display), 'Inter Tight', sans-serif";
const FONT_MONO = "var(--cl-font-mono), 'JetBrains Mono', ui-monospace, monospace";

interface ParallelInfo {
  name: string;
  printRun: number | null;
}

export interface SetDetailClientProps {
  setName: string;
  sport: string;
  league: string | null;
  tier: string;
  releaseDate: string | null;
  setId: number;
  setSlug: string;
  sampleImageUrl: string | null;
  cards: number;
  cardTypes: number;
  parallelTypes: number;
  autographs: number;
  autoParallels: number;
  totalParallels: number;
  athleteCount: number;
  subjectLabel?: string;
  teamLabel?: string;
  hasChecklist: boolean;
  hasNumberedParallels: boolean;
  hasBoxConfig: boolean;
  hasPackOdds: boolean;
  boxConfig: string | null;
  boxOffers: SealedBoxData | null;
  packOdds: string | null;
  entries: LeaderboardRow[];
  hasTeamData: boolean;
  breakSheetPlayers: BreakSheetPlayer[];
  parallelsList: ParallelInfo[];
  autographSubsetNames: string[];
  featuredArticle?: { slug: string; title: string; description: string; heroImage: string } | null;
  aeoSummary?: string | null;
  /** Optional human-written About paragraph (setNotes.ts), shown above aeoSummary. */
  aboutNote?: string | null;
  faqs?: { q: string; a: string }[];
  /** Card-image gallery, pre-read server-side from public/sets/cards/{slug}/. */
  cardImages?: CardGalleryImage[];
  /** Optional Topps product-page URL for the "About This Set" backlink. */
  toppsUrl?: string | null;
  /** Optional related article links rendered under the Topps backlink. */
  relatedLinks?: RelatedLink[];
  /** Per-subset checklists for the card-type tabs. */
  subsets?: SubsetChecklist[];
  /** Sold-comps "Last sold" feature flag (SOLD_COMPS_ENABLED). Off → no control renders. */
  soldCompsEnabled?: boolean;
  /** Release + grace date (YYYY-MM-DD) when this set isn't yet sellable; null when it is. Suppresses the per-row control. */
  soldCompsAvailableFrom?: string | null;
  /** One-line "sold prices turn on …" notice shown once above the tabs while gated; null when no notice applies. */
  soldCompsNoticeText?: string | null;
  /** Live-breaks feature flag (LIVE_BREAKS_ENABLED). Off → the breaks block never mounts. */
  liveBreaksEnabled?: boolean;
  /** Optional YouTube embed id or URL rendered in the Overview below the gallery. */
  videoUrl?: string | null;
  /** Optional per-set featured tab (setFeatureTabs.ts); null → tabs render as before. */
  featureTab?: FeatureTabConfig | null;
}

/** Extract an 11-char YouTube video id from a bare id or any common YouTube URL. */
function youTubeId(v: string | null | undefined): string | null {
  if (!v) return null;
  const s = v.trim();
  if (/^[A-Za-z0-9_-]{11}$/.test(s)) return s;
  const m = s.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

export interface RelatedLink {
  url: string;
  source: string;
  title: string;
  description: string;
}

/** Cached eBay sold-comp summary for a checklist row (State 2). */
export interface LastSoldSummary {
  priceCents: number;
  soldAt: string | null; // YYYY-MM-DD
  url: string | null; // EPN-wrapped affiliate item URL, or null
  type: "auction" | "bin" | "best_offer" | null;
  boaHydrated?: number | null; // 1 = accepted offer shown; 0 = BO, listed price shown; null = n/a
}

export interface SubsetChecklist {
  name: string;
  isAutograph: boolean;
  isBase: boolean;
  isRelic: boolean;
  isBooklet: boolean;
  /** Subset-level note (insert_sets.notes); surfaced only for zero-card subsets. */
  note?: string | null;
  cards: {
    code: string; player: string; playerRef?: string; team: string | null; isRookie: boolean;
    formats?: string | null; coPlayers?: { name: string; ref: string }[];
    // Identity for the sold-comps cache key / POST (present when the feature is on).
    insertSetId?: number; playerId?: number;
    // Appearance id + co-subject player ids — identify the distinct physical card
    // this row belongs to (see @/lib/physicalCards).
    appearanceId?: number; coPlayerIds?: number[];
    // Cached sold-comp summary, or null when nothing is cached yet (State 1).
    lastSold?: LastSoldSummary | null;
  }[];
  parallels: { name: string; printRun: number | null; note?: string | null; exclusivity?: string | null }[];
}

// ─── Helpers ────────────────────────────────────────────────────────────────────

// Per-card availability tag from player_appearances.formats (JSON array; NULL =
// all formats → no chip). Labels come from the actual formats: a single format
// reads "Hobby only" / "Mania only" / "Mega Box only"; multiple formats read
// "Hobby + Value" using the shared box labels.
export function formatAvailabilityTag(formats?: string | null): string | null {
  if (!formats) return null;
  let arr: string[];
  try { arr = JSON.parse(formats); } catch { return null; }
  if (!Array.isArray(arr) || arr.length === 0) return null;
  const keys = [...new Set(arr.map((x) => String(x).toLowerCase()))];
  if (keys.length === 1) {
    const k = keys[0];
    return k === "mega" ? "Mega Box only" : `${fmtBoxLabel(k)} only`;
  }
  return keys.map(fmtBoxLabel).join(" + ");
}

// Natural, stable sort of checklist rows by card_number so "RG-2" precedes
// "RG-10" and every appearance of one card (multi-subject rows) stays adjacent
// in its original (primary-first) order.
function naturalCode(code: string): (string | number)[] {
  return (code.match(/\d+|\D+/g) ?? []).map((t) => (/^\d+$/.test(t) ? Number(t) : t.toLowerCase()));
}
function sortByCard<T extends { code: string }>(cards: T[]): T[] {
  return cards
    .map((c, i) => ({ c, i }))
    .sort((a, b) => {
      const pa = naturalCode(a.c.code), pb = naturalCode(b.c.code);
      for (let k = 0; k < Math.max(pa.length, pb.length); k++) {
        const x = pa[k], y = pb[k];
        if (x === undefined) return -1;
        if (y === undefined) return 1;
        if (x !== y) return x < y ? -1 : 1;
      }
      return a.i - b.i; // stable: equal card numbers keep primary-first order
    })
    .map((w) => w.c);
}

// Multi-subject chip label from the co-subject count (own subject + co-players).
function subjectChip(coCount: number): string | null {
  if (coCount <= 0) return null;
  const total = coCount + 1;
  return total === 2 ? "DUAL" : total === 3 ? "TRIPLE" : total === 4 ? "QUAD" : `${total}-SUBJECT`;
}

// ─── "What each box can hit": per-format exclusivity model ─────────────────────
export interface FormatHitCard {
  key: string; label: string;
  exclusive: { name: string; hit: boolean }[];
  shared: { name: string; hit: boolean; others: string[] }[];
  parallels: string[];
}
export interface FormatHits { formats: FormatHitCard[]; faqs: { q: string; a: string }[]; }

// Top-level format keys of a MULTI-format box_config (values are objects), in order.
function multiFormatKeys(boxConfig: string | null): string[] {
  if (!boxConfig) return [];
  let raw: Record<string, unknown>;
  try { raw = JSON.parse(boxConfig); } catch { return []; }
  const vals = Object.values(raw);
  if (vals.length < 2 || typeof vals[0] !== "object" || vals[0] === null) return [];
  return Object.keys(raw);
}

export function buildFormatHits(
  subsets: SubsetChecklist[], boxConfig: string | null, packOdds: string | null, setName: string,
): FormatHits | null {
  const keys = multiFormatKeys(boxConfig);
  if (keys.length < 2) return null;
  const labelOf = (k: string) => fmtBoxLabel(k);
  let odds: Record<string, Record<string, unknown>> = {};
  if (packOdds) { try { const p = JSON.parse(packOdds); if (p && typeof Object.values(p)[0] === "object") odds = p; } catch { /* flat/none */ } }

  // Map a parallels.exclusivity string to one format key by case-insensitive
  // label-prefix match (longest wins). Unmatched → warn + skip.
  const exclusivityToKey = (excl: string): string | null => {
    const low = excl.trim().toLowerCase();
    let best: string | null = null, bestLen = 0;
    for (const k of keys) {
      const lab = labelOf(k).toLowerCase();
      if (low.startsWith(lab) && lab.length > bestLen) { best = k; bestLen = lab.length; }
    }
    if (!best) console.warn(`[format-hits] unmapped parallel exclusivity "${excl}" (box formats: ${keys.join(", ")})`);
    return best;
  };

  const exclusive: Record<string, { name: string; hit: boolean }[]> = {};
  const shared: Record<string, { name: string; hit: boolean; others: string[] }[]> = {};
  for (const k of keys) { exclusive[k] = []; shared[k] = []; }
  // Per parallel NAME → the set of formats it appears in anywhere in the set. A
  // name is exclusive to a format only when it never appears in another format
  // (so shared tiers like "Aqua Refractor" are not falsely listed).
  const nameFormats = new Map<string, Set<string>>();
  const addNameFmt = (name: string, k: string) => {
    if (!nameFormats.has(name)) nameFormats.set(name, new Set());
    nameFormats.get(name)!.add(k);
  };

  for (const s of subsets) {
    const hit = s.isAutograph || s.isRelic;
    // Subset format restriction = union of non-null card formats (∩ this set's formats).
    const union = new Set<string>();
    let anyNull = false;
    for (const c of s.cards) {
      if (!c.formats) { anyNull = true; continue; }
      try { for (const f of JSON.parse(c.formats)) union.add(String(f)); } catch { /* skip */ }
    }
    const fmts = [...union].filter((f) => keys.includes(f));
    if (fmts.length && !anyNull) {
      if (fmts.length === 1) exclusive[fmts[0]].push({ name: s.name, hit });
      else for (const f of fmts) shared[f].push({ name: s.name, hit, others: fmts.filter((x) => x !== f).map(labelOf) });
    }
    // Parallel presence: pack_odds keys per format + the exclusivity field.
    for (const p of s.parallels) {
      for (const k of keys) if (odds[k] && Object.prototype.hasOwnProperty.call(odds[k], `${s.name} ${p.name}`)) addNameFmt(p.name, k);
      if (p.exclusivity) { const k = exclusivityToKey(p.exclusivity); if (k) addNameFmt(p.name, k); }
    }
  }

  const parByFormat = new Map<string, string[]>(keys.map((k) => [k, []]));
  for (const [name, fset] of nameFormats) if (fset.size === 1) parByFormat.get([...fset][0])!.push(name);

  const formats: FormatHitCard[] = keys.map((k) => ({
    key: k, label: labelOf(k),
    exclusive: exclusive[k], shared: shared[k], parallels: parByFormat.get(k)!.sort(),
  }));
  const hasContent = formats.some((f) => f.exclusive.length || f.shared.length || f.parallels.length);
  if (!hasContent) return null;

  const faqs = formats
    .filter((f) => f.exclusive.length > 0)
    .map((f) => ({
      q: `Which cards are exclusive to ${f.label} boxes in ${setName}?`,
      a: `${f.label} boxes are the only place to pull ${f.exclusive.map((e) => e.name).join(", ")}.`,
    }));
  return { formats, faqs };
}


// Pack Odds column fall-through order lives in boxLabels.ts (ODDS_FORMAT_PREFERENCE),
// shared with the set-scoped athlete page so both resolve a figure the same way.

// `autoNames` is the set of lowercased subset names flagged is_autograph in the
// DB — the single source of truth. An odds key belongs to an autograph subset
// when it equals, or is prefixed by, one of those names (e.g. "Cactus Ink" and
// "Cactus Ink Orange Refractor"). This catches autograph subsets whose names
// lack the word "auto"/"signature" (Cactus Ink, Milky Way Marks, Equinox, …).
function formatDate(iso: string): string {
  const d = new Date(iso + "T00:00:00Z");
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}

function formatDateShort(iso: string): string {
  const d = new Date(iso + "T00:00:00Z");
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).toUpperCase();
}

function extractMeta(name: string, sport: string) {
  let rest = name.replace(/^\d{4}(-\d{2})?\s+/, "");
  const mfrs = ["Topps", "Panini", "Upper Deck", "Bowman", "Leaf"];
  let manufacturer = "";
  for (const m of mfrs) {
    if (rest.toLowerCase().startsWith(m.toLowerCase() + " ")) {
      manufacturer = m;
      rest = rest.slice(m.length + 1);
      break;
    }
  }
  // Remove sport suffix
  const sportWords = sport.split(" ");
  const restWords = rest.split(" ");
  while (sportWords.length > 0 && restWords.length > 0 &&
    restWords[restWords.length - 1].toLowerCase() === sportWords[sportWords.length - 1].toLowerCase()) {
    restWords.pop();
    sportWords.pop();
  }
  return { manufacturer: manufacturer.toUpperCase(), manufacturerName: manufacturer, brand: restWords.join(" ").toUpperCase() || manufacturer.toUpperCase() };
}

// ─── Avatar ─────────────────────────────────────────────────────────────────────

function InitialsAvatar({ name, size = 30 }: { name: string; size?: number }) {
  const initials = name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();
  return (
    <div
      className="rounded-full flex items-center justify-center flex-shrink-0"
      style={{
        width: size, height: size,
        background: "var(--brand-empty)", color: "var(--brand-slate)",
        fontSize: size * 0.35, fontWeight: 600,
      }}
    >
      {initials}
    </div>
  );
}

function TeamLogo({ teamName, sport, size = 24 }: { teamName: string; sport: string; size?: number }) {
  const src = getTeamLogo(teamName, sport);
  const [err, setErr] = useState(false);
  if (!src || err) return <InitialsAvatar name={teamName} size={size} />;
  return (
    <img src={src} alt={`${teamName} logo`} width={size} height={size}
      loading="lazy" decoding="async" className="flex-shrink-0"
      onError={() => setErr(true)}
      style={{ width: size, height: size, objectFit: "contain" }} />
  );
}

function PlayerAvatar({ name, nbaPlayerId, ufcImageUrl, mlbPlayerId, imageUrl, size = 30 }: {
  name: string; nbaPlayerId: number | null; ufcImageUrl: string | null;
  mlbPlayerId: number | null; imageUrl?: string | null; size?: number;
}) {
  const [err, setErr] = useState(false);
  const url = getNBAHeadshotUrl(nbaPlayerId) ?? getUFCHeadshotUrl(ufcImageUrl) ?? getMLBHeadshotUrl(mlbPlayerId) ?? (imageUrl || null);
  if (!url || err) return <InitialsAvatar name={name} size={size} />;
  return (
    <img src={url} alt={name} loading="lazy" onError={() => setErr(true)}
      className="rounded-full object-cover object-top flex-shrink-0"
      style={{ width: size, height: size }} />
  );
}

// ─── Athletes Rail ──────────────────────────────────────────────────────────────

interface TeamRow {
  team: string;
  athleteCount: number;
  totalCards: number;
  autographs: number;
  inserts: number;
  numberedParallels: number;
}

function AthletesRail({ entries, hasTeamData, setId, setSlug, subjectLabel = "Athletes", teamLabel = "Team", sport = "" }: {
  entries: LeaderboardRow[]; hasTeamData: boolean; setId: number; setSlug: string; subjectLabel?: string; teamLabel?: string; sport?: string;
}) {
  const [sortKey, setSortKey] = useState<SortKey>("totalCards");
  const [rookiesOnly, setRookiesOnly] = useState(false);
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [viewMode, setViewMode] = useState<"athletes" | "teams">("athletes");

  const filtered = useMemo(() => {
    let list = entries;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter((e) => e.name.toLowerCase().includes(q) || (e.team?.toLowerCase().includes(q)));
    }
    if (viewMode === "athletes" && rookiesOnly) list = list.filter((e) => e.isRookie);
    return [...list].sort((a, b) => {
      const diff = b[sortKey] - a[sortKey];
      return diff !== 0 ? diff : a.name.localeCompare(b.name);
    });
  }, [entries, query, rookiesOnly, sortKey, viewMode]);

  const teamRows = useMemo((): TeamRow[] => {
    if (viewMode !== "teams") return [];
    const map = new Map<string, TeamRow>();
    const source = query.trim()
      ? entries.filter((e) => e.name.toLowerCase().includes(query.trim().toLowerCase()) || (e.team?.toLowerCase().includes(query.trim().toLowerCase())))
      : entries;
    for (const e of source) {
      const t = e.team ?? "Unknown";
      if (!map.has(t)) map.set(t, { team: t, athleteCount: 0, totalCards: 0, autographs: 0, inserts: 0, numberedParallels: 0 });
      const row = map.get(t)!;
      row.athleteCount++;
      row.totalCards += e.totalCards;
      row.autographs += e.autographs;
      row.inserts += e.inserts;
      row.numberedParallels += e.numberedParallels;
    }
    return Array.from(map.values()).sort((a, b) => {
      const diff = b[sortKey] - a[sortKey];
      return diff !== 0 ? diff : a.team.localeCompare(b.team);
    });
  }, [entries, query, sortKey, viewMode]);

  const visible = showAll ? filtered : filtered.slice(0, 50);
  const avatarSize = 30;
  const rowPy = "9px 4px";

  const teamCount = useMemo(() => new Set(entries.map((e) => e.team).filter(Boolean)).size, [entries]);

  return (
    <div className="flex flex-col h-full" style={{ background: "var(--brand-card)" }}>
      {/* Athletes / Teams tabs */}
      {hasTeamData && (
        <div className="shrink-0 flex" style={{
          borderBottom: "1px solid var(--brand-line)",
          padding: "0 18px",
        }}>
          {([["athletes", `${subjectLabel} (${entries.length})`], ["teams", `${teamLabel}s (${teamCount})`]] as const).map(([mode, label]) => (
            <button key={mode} onClick={() => { setViewMode(mode); setShowAll(false); }}
              style={{
                padding: "12px 16px",
                fontFamily: FONT_DISPLAY,
                fontSize: 16,
                fontWeight: viewMode === mode ? 600 : 500,
                color: viewMode === mode ? "var(--brand-ink)" : "var(--brand-slate)",
                borderBottom: viewMode === mode ? "2px solid var(--brand-accent)" : "2px solid transparent",
                marginBottom: -1,
                background: "transparent",
                cursor: "pointer",
                transition: "all 150ms",
              }}>
              {label}
            </button>
          ))}
        </div>
      )}
      <div className="shrink-0 space-y-3" style={{ padding: "14px 18px 12px" }}>
        {/* Search */}
        <div className="relative">
          <svg className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none" style={{ color: "var(--brand-slate)" }}
            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
          <input
            type="text" value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${viewMode === "teams" ? `${teamLabel.toLowerCase()}s` : subjectLabel.toLowerCase()}…`}
            autoComplete="off" spellCheck={false}
            className="w-full outline-none"
            style={{
              background: "var(--brand-track)", borderRadius: 8, padding: "7px 10px 7px 30px",
              fontSize: 16, border: "none", color: "var(--brand-ink)",
            }}
          />
        </div>
        {/* Filter chips */}
        <div className="flex flex-wrap gap-1.5">
          {SORT_CHIPS.map((chip) => (
            <button key={chip.key} onClick={() => setSortKey(chip.key)}
              style={{
                borderRadius: 4, padding: "4px 9px",
                fontSize: 16, fontWeight: 500,
                background: sortKey === chip.key ? "var(--brand-ink)" : "transparent",
                color: sortKey === chip.key ? "var(--brand-page)" : "var(--brand-ink-soft)",
                border: sortKey === chip.key ? "1px solid var(--brand-ink)" : "1px solid var(--brand-line)",
              }}>
              {chip.label}
            </button>
          ))}
        </div>
        {/* Rookies only (hidden in teams view) */}
        {viewMode === "athletes" && (
          <label className="flex items-center gap-1.5 cursor-pointer" style={{ fontSize: 16, color: "var(--brand-ink-soft)" }}>
            <input type="checkbox" checked={rookiesOnly} onChange={() => setRookiesOnly((v) => !v)}
              style={{ accentColor: "var(--brand-ink)" }} />
            Rookies only
          </label>
        )}
      </div>
      {/* Column header */}
      <div className="shrink-0 flex justify-between items-center"
        style={{
          padding: "6px 18px", borderBottom: "1px solid var(--brand-line)",
          fontFamily: FONT_MONO, fontSize: 9, fontWeight: 600, letterSpacing: 1.6, color: "var(--brand-slate)",
          textTransform: "uppercase",
        }}>
        <span>{viewMode === "teams" ? teamLabel.toUpperCase() : "ATHLETE"}</span>
        <span>{SORT_CHIPS.find((c) => c.key === sortKey)?.label}</span>
      </div>
      {/* Rows */}
      <div className="flex-1 overflow-y-auto">
        {viewMode === "athletes" ? (
          /* ── Athletes View ── */
          visible.length === 0 ? (
            <p className="text-center py-8" style={{ fontSize: 16, color: "var(--brand-slate)", fontStyle: "italic" }}>No {subjectLabel.toLowerCase()} match.</p>
          ) : (
            <>
              {visible.map((entry, idx) => (
                <Link key={entry.id}
                  href={`/sets/${setSlug || setId}/athlete/${entry.slug || entry.id}`}
                  // Search selection: fire "search" only when a query is active (a
                  // deliberate pick from the search bar). Plain browsing clicks fire
                  // nothing here — the visit is counted as a "view" on page mount.
                  onClick={() => { if (query.trim()) trackEvent(entry.id, "search"); }}
                  className="flex items-center gap-2 transition-colors"
                  style={{ padding: rowPy, paddingLeft: 18, paddingRight: 18, borderBottom: "1px solid var(--brand-line)" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--brand-track)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 16, color: "var(--brand-slate)", width: 18, textAlign: "right", flexShrink: 0 }}>
                    {idx + 1}
                  </span>
                  <PlayerAvatar name={entry.name} nbaPlayerId={entry.nbaPlayerId} ufcImageUrl={entry.ufcImageUrl}
                    mlbPlayerId={entry.mlbPlayerId} imageUrl={entry.imageUrl} size={avatarSize} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="truncate" style={{ fontSize: 16, fontWeight: 500, color: "var(--brand-ink)" }}>{entry.name}</span>
                      {entry.isRookie && (
                        <span className="shrink-0" style={{
                          background: "var(--brand-accent)", color: "var(--brand-head)",
                          fontSize: 14, fontWeight: 700, letterSpacing: 0.6,
                          padding: "1px 4px", borderRadius: 2, lineHeight: 1.2,
                        }}>RC</span>
                      )}
                    </div>
                    {hasTeamData && entry.team && (
                      <p className="truncate" style={{ fontSize: 16, color: "var(--brand-slate)", marginTop: 1 }}>{entry.team}</p>
                    )}
                  </div>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 600, color: "var(--brand-ink)", flexShrink: 0 }}>
                    {entry[sortKey].toLocaleString()}
                  </span>
                </Link>
              ))}
              {!showAll && filtered.length > 50 && (
                <button onClick={() => setShowAll(true)}
                  className="w-full py-3" style={{ fontSize: 16, fontWeight: 600, color: "var(--brand-ink)" }}>
                  Show all {filtered.length.toLocaleString()} {subjectLabel.toLowerCase()}
                </button>
              )}
            </>
          )
        ) : (
          /* ── Teams View ── */
          teamRows.length === 0 ? (
            <p className="text-center py-8" style={{ fontSize: 16, color: "var(--brand-slate)", fontStyle: "italic" }}>No teams match.</p>
          ) : (
            <>
              {(showAll ? teamRows : teamRows.slice(0, 50)).map((tr, idx) => (
                <Link key={tr.team}
                  href={`/sets/${setSlug || setId}/team/${tr.team.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`}
                  className="flex items-center gap-2 transition-colors"
                  style={{ padding: rowPy, paddingLeft: 18, paddingRight: 18, borderBottom: "1px solid var(--brand-line)", textDecoration: "none" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--brand-track)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 16, color: "var(--brand-slate)", width: 18, textAlign: "right", flexShrink: 0 }}>
                    {idx + 1}
                  </span>
                  <TeamLogo teamName={tr.team} sport={sport} size={avatarSize} />
                  <div className="flex-1 min-w-0">
                    <span className="truncate block" style={{ fontSize: 16, fontWeight: 500, color: "var(--brand-ink)" }}>{tr.team}</span>
                    <p className="truncate" style={{ fontSize: 16, color: "var(--brand-slate)", marginTop: 1 }}>
                      {tr.athleteCount} {tr.athleteCount === 1 ? "Athlete" : "Athletes"}
                    </p>
                  </div>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 600, color: "var(--brand-ink)", flexShrink: 0 }}>
                    {tr[sortKey].toLocaleString()}
                  </span>
                </Link>
              ))}
              {!showAll && teamRows.length > 50 && (
                <button onClick={() => setShowAll(true)}
                  className="w-full py-3" style={{ fontSize: 16, fontWeight: 600, color: "var(--brand-ink)" }}>
                  Show all {teamRows.length.toLocaleString()} teams
                </button>
              )}
            </>
          )
        )}
      </div>
    </div>
  );
}

// ─── Athletes rail region (one instance) ────────────────────────────────────────
// Single rail, rendered once into the server HTML. At ≥1180 it is a sticky left
// sidebar; under 1180 it is a slide-up drawer opened from the app bar. While the
// drawer is closed under 1180 it is visibility:hidden — out of the tab order and
// the accessibility tree — but still in the DOM. The body scroll-lock and Escape
// handler apply only under 1180 and release if the viewport crosses 1180 while the
// drawer is open.
function AthletesRailRegion({ drawerOpen, onClose, entries, hasTeamData, setId, setSlug, subjectLabel = "Athletes", teamLabel = "Team", sport = "" }: {
  drawerOpen: boolean; onClose: () => void;
  entries: LeaderboardRow[]; hasTeamData: boolean; setId: number; setSlug: string; subjectLabel?: string; teamLabel?: string; sport?: string;
}) {
  useEffect(() => {
    if (!drawerOpen) return;
    const mq = window.matchMedia("(max-width: 1179.98px)");
    const applyLock = () => { document.body.style.overflow = mq.matches ? "hidden" : ""; };
    function onKey(e: KeyboardEvent) { if (e.key === "Escape") onClose(); }
    applyLock();
    mq.addEventListener("change", applyLock);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      mq.removeEventListener("change", applyLock);
      window.removeEventListener("keydown", onKey);
    };
  }, [drawerOpen, onClose]);

  return (
    <aside
      aria-label={`${subjectLabel} in Set`}
      className={[
        "fixed inset-0 z-[100] flex flex-col transition-transform duration-200 ease-out",
        drawerOpen
          ? "max-[1180px]:translate-y-0 max-[1180px]:visible"
          : "max-[1180px]:translate-y-full max-[1180px]:invisible",
        "min-[1180px]:sticky min-[1180px]:top-0 min-[1180px]:z-auto min-[1180px]:h-screen",
        "min-[1180px]:translate-y-0 min-[1180px]:visible min-[1180px]:overflow-y-auto",
        "min-[1180px]:border-r min-[1180px]:border-[color:var(--brand-line)]",
      ].join(" ")}
      style={{ background: "var(--brand-card)" }}>
      {/* Drawer close header — under 1180 only */}
      <div className="flex items-center shrink-0 min-[1180px]:hidden" style={{ padding: "14px 16px", background: "var(--brand-card)" }}>
        <button onClick={onClose} aria-label="Close" className="p-1">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="var(--brand-ink)" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <div className="flex-1 min-h-0 overflow-y-auto min-[1180px]:overflow-visible">
        <AthletesRail entries={entries} hasTeamData={hasTeamData} setId={setId} setSlug={setSlug} subjectLabel={subjectLabel} teamLabel={teamLabel} sport={sport} />
      </div>
    </aside>
  );
}

// ─── Coverage Card ──────────────────────────────────────────────────────────────

function CoverageCard({ hasChecklist, hasNumberedParallels, hasBoxConfig, hasPackOdds, breakSheetPlayers, setName, sport, league, setSlug }: {
  hasChecklist: boolean; hasNumberedParallels: boolean; hasBoxConfig: boolean; hasPackOdds: boolean;
  breakSheetPlayers: BreakSheetPlayer[]; setName: string; sport: string; league: string | null; setSlug: string;
}) {
  const rows = [
    { label: "Athlete Checklist", ok: hasChecklist },
    { label: "Numbered Parallels", ok: hasNumberedParallels },
    { label: "Box Configuration", ok: hasBoxConfig },
    { label: "Pack Odds", ok: hasPackOdds },
  ];
  return (
    <div style={{
      background: "var(--brand-page)", border: "1px solid var(--brand-line)", borderRadius: 8, padding: "12px 14px",
    }}>
      <div className="flex items-center justify-between" style={{ marginBottom: 10 }}>
        <span style={{ fontFamily: FONT_MONO, fontSize: 9, fontWeight: 600, letterSpacing: 1.6, color: "var(--brand-slate)", textTransform: "uppercase" }}>
          Coverage
        </span>
        <BreakSheetLink slug={setSlug} setName={setName} sport={sport} league={league} players={breakSheetPlayers} />
      </div>
      <div className="space-y-2">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between">
            <span style={{ fontSize: 16, color: "var(--brand-ink-soft)" }}>{r.label}</span>
            <span
              aria-label={r.ok ? "Present" : "Missing"}
              style={{
                width: 8, height: 8, borderRadius: "50%",
                background: r.ok ? "var(--brand-ok)" : "var(--brand-fog)",
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Stat Strip ─────────────────────────────────────────────────────────────────

function StatStrip({ items }: { items: { label: string; value: number }[] }) {
  // One responsive grid: 3 columns (2 rows) under 1180, 6 columns (1 row) at
  // 1180+. Border placement depends on both the cell index and the column count,
  // so each cell carries max-/min-breakpoint border classes; padding and font
  // sizes move to responsive utilities. Rendered values match the former twin.
  const n = items.length;
  return (
    <div className="grid grid-cols-3 min-[1180px]:grid-cols-6" style={{ borderBottom: "1px solid var(--brand-line)", background: "var(--brand-card)" }}>
      {items.map((item, i) => (
        <div
          key={item.label}
          className={[
            "px-4 py-[14px] min-[1180px]:px-[22px] min-[1180px]:py-[18px]",
            "border-[color:var(--brand-line)]",
            (i % 3) < 2 ? "max-[1180px]:border-r" : "",
            i < 3 ? "max-[1180px]:border-b" : "",
            i < n - 1 ? "min-[1180px]:border-r" : "",
          ].join(" ")}>
          <div className="text-[8px] min-[1180px]:text-[9px]" style={{ fontFamily: FONT_MONO, fontWeight: 600, letterSpacing: 1.6, color: "var(--brand-slate)", textTransform: "uppercase" }}>
            {item.label}
          </div>
          <div className="text-[20px] min-[1180px]:text-[26px]" style={{ fontFamily: "var(--brand-font-head)", fontSynthesisWeight: "none", fontWeight: 400, color: "var(--brand-ink)", marginTop: 4 }}>
            {item.value.toLocaleString()}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Tab: Box Config ────────────────────────────────────────────────────────────

// ─── Card Gallery ───────────────────────────────────────────────────────────

// Every gallery card renders at this fixed height; width follows the image's
// intrinsic aspect (vertical 5:7 → 150px wide; horizontal cards render wider).
const CARD_GALLERY_H = 210;

function CardGallery({ images, setName }: { images: CardGalleryImage[]; setName: string }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  // Recompute arrow visibility from the live scroll metrics. Left hides at the
  // start, right hides at the end (1px tolerance for sub-pixel rounding), and
  // when everything fits (scrollWidth <= clientWidth) neither shows.
  const updateArrows = () => {
    const el = scrollRef.current;
    if (!el) return;
    const { scrollLeft, clientWidth, scrollWidth } = el;
    setCanLeft(scrollLeft > 0);
    setCanRight(scrollLeft + clientWidth < scrollWidth - 1);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateArrows();
    el.addEventListener("scroll", updateArrows, { passive: true });
    const ro = new ResizeObserver(updateArrows);
    ro.observe(el);
    window.addEventListener("resize", updateArrows);
    return () => {
      el.removeEventListener("scroll", updateArrows);
      ro.disconnect();
      window.removeEventListener("resize", updateArrows);
    };
  }, [images.length]);

  // Scroll by one card. Cards can now have different widths (horizontal cards
  // are wider), so step by the *next* card's actual width in the scroll
  // direction (measured live) rather than assuming a uniform card width.
  const scrollByCard = (dir: 1 | -1) => {
    const el = scrollRef.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-card]"));
    if (cards.length === 0) return;
    const row = cards[0].parentElement;
    const gap = row ? parseFloat(getComputedStyle(row).columnGap) || 0 : 0;
    const base = cards[0].offsetLeft; // content-relative origin (offsetParent-agnostic)
    const left = el.scrollLeft;
    let target: HTMLElement;
    if (dir === 1) {
      target = cards.find((c) => c.offsetLeft - base > left + 1) ?? cards[cards.length - 1];
    } else {
      target = [...cards].reverse().find((c) => c.offsetLeft - base < left - 1) ?? cards[0];
    }
    el.scrollBy({ left: dir * (target.offsetWidth + gap), behavior: "smooth" });
  };

  const arrowBtn = (dir: 1 | -1) => (
    <button
      type="button"
      aria-label={dir === -1 ? "Scroll gallery left" : "Scroll gallery right"}
      onClick={() => scrollByCard(dir)}
      className="rounded-lg flex items-center justify-center border transition-colors bg-[var(--brand-track)] hover:bg-[var(--brand-line)]"
      style={{ width: 28, height: 28, borderColor: "var(--brand-line)", color: "var(--brand-ink-soft)" }}
    >
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d={dir === -1 ? "M15.75 19.5 8.25 12l7.5-7.5" : "m8.25 4.5 7.5 7.5-7.5 7.5"} />
      </svg>
    </button>
  );

  return (
    <section>
      <div className="flex items-center justify-between" style={{ marginBottom: 12 }}>
        <h2 style={{ fontFamily: FONT_MONO, fontSize: 9, fontWeight: 600, letterSpacing: 1.6, color: "var(--brand-slate)", textTransform: "uppercase" }}>
          Card Gallery
        </h2>
        {(canLeft || canRight) && (
          <div className="flex items-center gap-1.5">
            {canLeft && arrowBtn(-1)}
            {canRight && arrowBtn(1)}
          </div>
        )}
      </div>
      {/* Bounded scroll container: constrained to the parent's width and
          scrolls internally. min-w-0 + max-w-full stop the flex contents
          from sizing this wrapper (and the page) wide. */}
      <div ref={scrollRef} className="w-full max-w-full min-w-0 overflow-x-auto no-scrollbar">
        <div className="flex flex-nowrap gap-3" style={{ paddingBottom: 4 }}>
          {images.map(({ src, n, width, height }) => (
            // Fixed HEIGHT, natural width: every card is CARD_GALLERY_H tall and
            // its width follows the image's intrinsic aspect ratio (vertical
            // cards stay 5:7 → 150px; horizontal cards render wider). The
            // aspect-ratio reserves the box before the image loads → no shift.
            <div
              key={src}
              data-card
              className="shrink-0"
              style={{ height: CARD_GALLERY_H, aspectRatio: `${width} / ${height}`, overflow: "hidden", border: "1px solid var(--brand-line)", background: "var(--brand-track)" }}
            >
              <img
                src={src}
                alt={`${setName} card ${n}`}
                width={width}
                height={height}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Tab: Overview ──────────────────────────────────────────────────────────

function OverviewContent({ boxConfig, boxOffers, setSlug, cards, cardTypes, parallelTypes, autographs, autoParallels, totalParallels, athleteCount, releaseDate, hasChecklist, hasNumberedParallels, hasBoxConfig, hasPackOdds, subjectLabel = "Athletes", featuredArticle, setName, aeoSummary, aboutNote, faqs, cardImages, toppsUrl, relatedLinks, subsets = [], packOdds = null, liveBreaksEnabled = false, videoUrl = null, unpublishedSubsets = [], oddsResolver, baseOddsResolver }: {
  boxConfig: string | null; boxOffers: SealedBoxData | null; setSlug: string; cards: number; cardTypes: number; parallelTypes: number;
  autographs: number; autoParallels: number; totalParallels: number; athleteCount: number;
  releaseDate: string | null; hasChecklist: boolean; hasNumberedParallels: boolean;
  hasBoxConfig: boolean; hasPackOdds: boolean; subjectLabel?: string;
  featuredArticle?: { slug: string; title: string; description: string; heroImage: string } | null;
  setName: string; aeoSummary?: string | null; aboutNote?: string | null; faqs?: { q: string; a: string }[];
  cardImages?: CardGalleryImage[]; toppsUrl?: string | null; relatedLinks?: RelatedLink[];
  subsets?: SubsetChecklist[]; packOdds?: string | null; liveBreaksEnabled?: boolean; videoUrl?: string | null;
  unpublishedSubsets?: SubsetChecklist[];
  oddsResolver?: (subsetName: string, parallelName: string) => { denom: number; format: string | null } | null;
  baseOddsResolver?: (subsetName: string) => { denom: number; format: string | null } | null;
}) {
  const ytId = youTubeId(videoUrl);
  const boxManufacturer = extractMeta(setName, "").manufacturerName;
  const formatHits = buildFormatHits(subsets, boxConfig, packOdds, setName);
  const allFaqs = [...(faqs ?? []), ...(formatHits?.faqs ?? [])];

  return (
    <div className="space-y-8">
      {/* Card Gallery — only renders when card images exist in
          public/sets/cards/{slug}/. Display-only horizontal scroll row. */}
      {cardImages && cardImages.length > 0 && (
        <CardGallery images={cardImages} setName={setName} />
      )}

      {/* Overview video — responsive 16:9 YouTube embed */}
      {ytId && (
        <section>
          <div style={{ position: "relative", width: "100%", paddingTop: "56.25%", borderRadius: 8, overflow: "hidden", border: "1px solid var(--brand-line)", background: "var(--brand-track)" }}>
            <iframe
              src={`https://www.youtube.com/embed/${ytId}`}
              title={`${setName} — box break & review`}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
            />
          </div>
        </section>
      )}

      {/* Set Summary */}
      {(aboutNote || aeoSummary || toppsUrl || (relatedLinks && relatedLinks.length > 0)) && (
        <section>
          <h2 style={{ fontFamily: FONT_MONO, fontSize: 9, fontWeight: 600, letterSpacing: 1.6, color: "var(--brand-slate)", textTransform: "uppercase", marginBottom: 12 }}>
            About This Set
          </h2>
          {aboutNote && (
            <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--brand-ink-soft)", margin: `0 0 ${aeoSummary ? 12 : 0}px` }}>
              {aboutNote}
            </p>
          )}
          {aeoSummary && (
            <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--brand-ink-soft)", margin: 0 }}>
              {aeoSummary.startsWith(setName) ? (
                <>
                  <strong style={{ color: "var(--brand-ink)" }}>{setName}</strong>
                  {aeoSummary.slice(setName.length)}
                </>
              ) : (
                aeoSummary
              )}
            </p>
          )}
          {/* Manufacturer product backlink — only when a URL is set for this set.
              Label follows the set's manufacturer (derived from the name), falling
              back to the generic word when it can't be determined. */}
          {toppsUrl && (
            <a
              href={toppsUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex", alignItems: "center", gap: 5,
                marginTop: aeoSummary ? 12 : 0, fontSize: 15, fontWeight: 600,
                color: "var(--brand-accent)", textDecoration: "none",
              }}
            >
              View on {extractMeta(setName, "").manufacturerName || "manufacturer"} website
              <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
              </svg>
            </a>
          )}
          {/* Related article backlinks (e.g. Topps RIPPED). */}
          {relatedLinks && relatedLinks.length > 0 && (
            <div style={{ marginTop: aeoSummary || toppsUrl ? 20 : 0 }}>
              <h2 style={{ fontFamily: FONT_MONO, fontSize: 9, fontWeight: 600, letterSpacing: 1.6, color: "var(--brand-slate)", textTransform: "uppercase", marginBottom: 10 }}>
                Read more on {relatedLinks[0].source}
              </h2>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                {relatedLinks.map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontSize: 15, fontWeight: 600, color: "var(--brand-accent)", textDecoration: "none" }}
                    >
                      {link.title}
                    </a>
                    {link.description && (
                      <p style={{ fontSize: 13, lineHeight: 1.55, color: "var(--brand-slate)", margin: "2px 0 0" }}>
                        {link.description}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* Quick Stats */}
      <div>
        <div style={{ fontFamily: FONT_MONO, fontSize: 9, fontWeight: 600, letterSpacing: 1.6, color: "var(--brand-slate)", textTransform: "uppercase", marginBottom: 12 }}>
          At a Glance
        </div>
        <div className="grid grid-cols-2 min-[1180px]:grid-cols-3 gap-3">
          {[
            { label: subjectLabel, value: athleteCount, show: athleteCount > 0 },
            { label: "Total Cards", value: cards, show: cards > 0 },
            { label: "Card Types", value: cardTypes, show: cardTypes > 0 },
            { label: "Autographs", value: autographs, show: autographs > 0 },
            { label: "Parallel Types", value: parallelTypes, show: parallelTypes > 0 },
            { label: "Total Parallels", value: totalParallels, show: totalParallels > 0 },
          ].filter(s => s.show).map((s) => (
            <div key={s.label} style={{
              background: "var(--brand-card)", border: "1px solid var(--brand-line)", borderRadius: 8, padding: "14px 16px",
            }}>
              <div style={{ fontFamily: "var(--brand-font-head)", fontSynthesisWeight: "none", fontSize: 26, fontWeight: 400, color: "var(--brand-ink)" }}>
                {s.value.toLocaleString()}
              </div>
              <div style={{ fontSize: 16, color: "var(--brand-slate)", marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Coverage Status */}
      <div>
        <div style={{ fontFamily: FONT_MONO, fontSize: 9, fontWeight: 600, letterSpacing: 1.6, color: "var(--brand-slate)", textTransform: "uppercase", marginBottom: 12 }}>
          Coverage
        </div>
        <div style={{ background: "var(--brand-card)", border: "1px solid var(--brand-line)", borderRadius: 8, padding: "14px 16px" }}>
          <div className="grid grid-cols-2 min-[1180px]:grid-cols-4 gap-3">
            {[
              { label: "Athlete Checklist", ok: hasChecklist },
              { label: "Numbered Parallels", ok: hasNumberedParallels },
              { label: "Box Configuration", ok: hasBoxConfig },
              { label: "Pack Odds", ok: hasPackOdds },
            ].map((r) => (
              <div key={r.label} className="flex items-center gap-2">
                <span aria-label={r.ok ? "Present" : "Missing"} style={{
                  width: 8, height: 8, borderRadius: "50%", flexShrink: 0,
                  background: r.ok ? "var(--brand-ok)" : "var(--brand-fog)",
                }} />
                <span style={{ fontSize: 16, color: "var(--brand-ink-soft)" }}>{r.label}</span>
              </div>
            ))}
          </div>
          {releaseDate && (
            <div className="mt-3 pt-3" style={{ borderTop: "1px solid var(--brand-line)" }}>
              <span style={{ fontSize: 16, color: "var(--brand-slate)" }}>Release Date: </span>
              <span style={{ fontSize: 16, fontWeight: 600, color: "var(--brand-ink)" }}>
                {new Date(releaseDate + "T00:00:00Z").toLocaleDateString("en-US", {
                  month: "long", day: "numeric", year: "numeric", timeZone: "UTC",
                })}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Box Configuration */}
      <BoxConfigTable boxConfig={boxConfig} packOdds={packOdds} manufacturer={boxManufacturer} />

      {/* What each box can hit — format-exclusivity map (multi-format sets only) */}
      {formatHits && (
        <div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 9, fontWeight: 600, letterSpacing: 1.6, color: "var(--brand-slate)", textTransform: "uppercase", marginBottom: 12 }}>
            What Each Box Can Hit
          </div>
          <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${Math.min(formatHits.formats.length, 3)}, minmax(0, 1fr))` }}>
            {formatHits.formats.map((f) => (
              <div key={f.key} style={{ background: "var(--brand-card)", border: "1px solid var(--brand-line)", borderRadius: 8, padding: 16 }}>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 16, fontWeight: 600, color: "var(--brand-ink)", marginBottom: 10 }}>{f.label}</div>
                {f.exclusive.length > 0 && (
                  <div style={{ marginBottom: 10 }}>
                    <div style={{ fontFamily: FONT_MONO, fontSize: 9, fontWeight: 700, letterSpacing: 0.5, color: "var(--brand-slate)", textTransform: "uppercase", marginBottom: 6 }}>Exclusive to {f.label}</div>
                    <ul className="space-y-1">
                      {f.exclusive.map((s) => (
                        <li key={s.name} style={{ fontSize: 14, color: "var(--brand-ink-soft)", display: "flex", alignItems: "center", gap: 6 }}>
                          {s.hit && <span title="Autograph / relic" aria-label="hit" style={{ flexShrink: 0 }}>🖊</span>}
                          <span>{s.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {f.shared.length > 0 && (
                  <div style={{ marginBottom: 10 }}>
                    <div style={{ fontFamily: FONT_MONO, fontSize: 9, fontWeight: 700, letterSpacing: 0.5, color: "var(--brand-slate)", textTransform: "uppercase", marginBottom: 6 }}>Shared</div>
                    <ul className="space-y-1">
                      {f.shared.map((s) => (
                        <li key={s.name} style={{ fontSize: 14, color: "var(--brand-ink-soft)", display: "flex", alignItems: "center", gap: 6 }}>
                          {s.hit && <span title="Autograph / relic" aria-label="hit" style={{ flexShrink: 0 }}>🖊</span>}
                          <span>{s.name} <span style={{ color: "var(--brand-slate)" }}>· with {s.others.join(" + ")}</span></span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {f.parallels.length > 0 && (
                  <details>
                    <summary style={{ fontFamily: FONT_MONO, fontSize: 9, fontWeight: 700, letterSpacing: 0.5, color: "var(--brand-slate)", textTransform: "uppercase", cursor: "pointer" }}>
                      Parallels ({f.parallels.length})
                    </summary>
                    <div style={{ fontSize: 13, color: "var(--brand-slate)", marginTop: 6, lineHeight: 1.6 }}>{f.parallels.join(", ")}</div>
                  </details>
                )}
              </div>
            ))}
          </div>
          <p style={{ fontSize: 13, color: "var(--brand-slate)", marginTop: 10 }}>Everything else appears in all formats.</p>
        </div>
      )}

      {/* Live break spots from eBay (client-fetched; above Sealed Boxes) */}
      <LiveBreaksSet setSlug={setSlug} enabled={liveBreaksEnabled} />

      {/* Live sealed-box offers from eBay (under Box Configuration) */}
      <SealedBoxOffers data={boxOffers} setSlug={setSlug} />

      {/* Featured Article */}
      {featuredArticle && (
        <div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 9, fontWeight: 600, letterSpacing: 1.6, color: "var(--brand-slate)", textTransform: "uppercase", marginBottom: 12 }}>
            Featured Article
          </div>
          <a
            href={`/articles/${featuredArticle.slug}`}
            style={{
              display: "flex", gap: 16, background: "var(--brand-card)", border: "1px solid var(--brand-line)",
              borderRadius: 8, padding: 16, textDecoration: "none", transition: "box-shadow 0.15s",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 14px rgba(15,15,14,0.08)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}
          >
            {featuredArticle.heroImage && (
              <img src={featuredArticle.heroImage} alt="" width={100} height={140}
                style={{ width: 100, height: 140, objectFit: "cover", borderRadius: 4, flexShrink: 0 }} />
            )}
            <div style={{ minWidth: 0 }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 16, fontWeight: 600, color: "var(--brand-ink)", lineHeight: 1.3 }}>
                {featuredArticle.title}
              </div>
              <div style={{ fontSize: 14, color: "var(--brand-slate)", marginTop: 6, lineHeight: 1.5, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                {featuredArticle.description}
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 11, fontWeight: 600, color: "var(--brand-accent)", marginTop: 10 }}>
                READ FULL ARTICLE &rarr;
              </div>
            </div>
          </a>
        </div>
      )}

      {/* Zero-card subsets whose tab was hidden (checklist not yet published) */}
      {oddsResolver && baseOddsResolver && (
        <UnpublishedSubsetsBlock
          subsets={unpublishedSubsets}
          oddsResolver={oddsResolver}
          baseOddsResolver={baseOddsResolver}
          showNumbered={hasNumberedParallels}
        />
      )}

      {/* FAQ / Q&A */}
      {allFaqs.length > 0 && (
        <section>
          <h2 style={{ fontFamily: FONT_MONO, fontSize: 9, fontWeight: 600, letterSpacing: 1.6, color: "var(--brand-slate)", textTransform: "uppercase", marginBottom: 12 }}>
            Frequently Asked Questions
          </h2>
          <div style={{ background: "var(--brand-card)", border: "1px solid var(--brand-line)", borderRadius: 8 }}>
            {allFaqs.map((f, i) => (
              <div key={f.q} style={{ padding: "16px", borderTop: i > 0 ? "1px solid var(--brand-line)" : "none" }}>
                <h3 style={{ fontFamily: FONT_DISPLAY, fontSize: 17, fontWeight: 600, color: "var(--brand-ink)", margin: 0, lineHeight: 1.3 }}>
                  {f.q}
                </h3>
                <p style={{ fontSize: 15, lineHeight: 1.6, color: "var(--brand-ink-soft)", margin: "8px 0 0" }}>
                  {f.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

// ─── Shared Odds Table ──────────────────────────────────────────────────────────

/**
 * Overview block listing zero-card subsets whose card tab was hidden (checklist
 * not yet published). Per subset: name, note, its own base-card odds (if a key
 * exists) and its parallels with print run and odds, via the shared ParallelTable
 * and the same per-format resolver the tabs use. No card rows, no sale controls.
 * Renders nothing when there are no such subsets.
 */
function UnpublishedSubsetsBlock({ subsets, oddsResolver, baseOddsResolver, showNumbered }: {
  subsets: SubsetChecklist[];
  oddsResolver: (subsetName: string, parallelName: string) => { denom: number; format: string | null } | null;
  baseOddsResolver: (subsetName: string) => { denom: number; format: string | null } | null;
  showNumbered: boolean;
}) {
  if (subsets.length === 0) return null;
  const toCell = (o: { denom: number; format: string | null } | null) =>
    o ? { text: denomToDisplay(o.denom), tag: o.format && o.format !== "hobby" ? fmtBoxLabel(o.format) : null } : null;
  return (
    <section>
      <h2 style={{ fontFamily: FONT_MONO, fontSize: 9, fontWeight: 600, letterSpacing: 1.6, color: "var(--brand-slate)", textTransform: "uppercase", marginBottom: 12 }}>
        Checklist not yet published
      </h2>
      <div className="flex flex-col gap-7">
        {subsets.map((s) => {
          const rows: ParallelRowData[] = [];
          const base = baseOddsResolver(s.name);
          if (base) rows.push({ name: "Base", printRun: null, note: null, odds: toCell(base) });
          for (const p of s.parallels) {
            rows.push({
              name: p.name, printRun: p.printRun, note: p.note, exclusivity: p.exclusivity ?? null,
              odds: toCell(oddsResolver(s.name, p.name)),
            });
          }
          return (
            <div key={s.name}>
              <h3 style={{ fontFamily: FONT_DISPLAY, fontSize: 18, fontWeight: 600, color: "var(--brand-ink)", margin: 0 }}>
                {s.name}
              </h3>
              {s.note && (
                <p style={{ fontSize: 14, lineHeight: 1.5, color: "var(--brand-slate)", margin: "4px 0 0" }}>{s.note}</p>
              )}
              {rows.length > 0 && <ParallelTable rows={rows} showNumbered={showNumbered} />}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function EmptyTab({ label }: { label: string }) {
  return (
    <div style={{
      padding: "40px 20px", textAlign: "center", fontSize: 16,
      fontStyle: "italic", color: "var(--brand-slate)",
    }}>{label}</div>
  );
}

// ─── Card-type tabs (Base / Insert / Relic / Autograph / Booklets) ──────────────

/** Chips shown for a subset within a given tab (never removes it from anywhere). */
function chipsFor(s: SubsetChecklist, tab: CardTab): { label: string; accent?: boolean }[] {
  const out: { label: string; accent?: boolean }[] = [];
  if (tab === "Autograph Cards") {
    if (s.isRelic) out.push({ label: "RELIC" });
    if (s.isBooklet) out.push({ label: "BOOKLET", accent: true });
  } else if (tab === "Booklets") {
    if (s.isAutograph) out.push({ label: "AUTO" });
    if (s.isRelic) out.push({ label: "RELIC" });
  } else if (tab === "Relic Cards") {
    if (s.isBooklet) out.push({ label: "BOOKLET" });
  }
  return out;
}

/** One subset on the set page: builds rows + checklist, delegates rendering to the
 *  shared SubsetCard (no shopLink → 3-column table, identical to before). */
function SubsetSection({ subset, tab, showNumbered, oddsFor, setId, setSlug, soldCompsEnabled, soldCompsAvailableFrom = null }: {
  subset: SubsetChecklist; tab: CardTab;
  showNumbered: boolean;
  oddsFor: (parallelName: string) => { denom: number; format: string | null } | null;
  setId: number; setSlug?: string; soldCompsEnabled?: boolean; soldCompsAvailableFrom?: string | null;
}) {
  // Attribution footer shows once any row in THIS table is priced — on load
  // (a cached summary) or after a click (bumps the counter).
  const [pricedBump, setPricedBump] = useState(0);
  const initiallyPriced = soldCompsEnabled && subset.cards.some((c) => c.lastSold?.priceCents != null);
  const showAttribution = !!soldCompsEnabled && (initiallyPriced || pricedBump > 0);
  const chips = chipsFor(subset, tab);
  const pars = subset.parallels;
  const tableRows: ParallelRowData[] = pars.map((p) => {
    const o = oddsFor(p.name);
    return {
      name: p.name,
      printRun: p.printRun,
      note: p.note,
      exclusivity: p.exclusivity ?? null,
      odds: o ? { text: denomToDisplay(o.denom), tag: o.format && o.format !== "hobby" ? fmtBoxLabel(o.format) : null } : null,
    };
  });

  const setBase = `/sets/${setSlug || setId}/athlete`;
  const sorted = sortByCard(subset.cards);
  // Distinct physical cards, via the shared helper: numbered rows collapse by
  // card_number; numberless rows count per card (co-subjects grouped).
  const distinctCards = countPhysicalCards(
    subset.cards.map((c, i) => ({
      insertSetId: c.insertSetId ?? 0,
      cardNumber: c.code,
      appearanceId: c.appearanceId ?? -(i + 1),
      playerId: c.playerId,
      coPlayerIds: c.coPlayerIds,
    }))
  );
  const linkStyle: React.CSSProperties = { color: "inherit", textDecoration: "none" };

  const checklist = (
    <div style={{ border: "1px solid var(--brand-line)", borderRadius: 8, overflow: "hidden", background: "var(--brand-card)" }}>
      {sorted.map((c, i) => {
        const availTag = formatAvailabilityTag(c.formats);
        const cos = c.coPlayers ?? [];
        const chip = subjectChip(cos.length);
        return (
        <div key={`${c.code}-${i}`} className="flex gap-3 items-start min-[1180px]:items-center"
          style={{ padding: "8px 12px", borderTop: i > 0 ? "1px solid var(--brand-line)" : "none", flexWrap: "wrap" }}>
          <span className="shrink-0" style={{ fontFamily: FONT_MONO, fontSize: 13, color: "var(--brand-slate)", minWidth: 54 }}>{c.code}</span>
          {/* Text column. Under 1180 this is a wrapping flex column: the name (and
              its inline markers) on the first line, the team forced onto its own
              line beneath (basis-full). At 1180+ it is display:contents, so the
              name, markers and team become direct row items and lay out exactly as
              the former single-line trailing cluster (name grows, the rest sit to
              the right). The last-sold control is a sibling, so on phones it stays
              on the right aligned to the name line and the team can never run under
              it; at 1180+ it hoists into place as the last right item. */}
          <div className="min-[1180px]:contents flex flex-wrap items-baseline flex-1 min-w-0 gap-x-2 gap-y-1">
            <span className="min-w-0 min-[1180px]:flex-1" style={{ fontSize: 15, fontWeight: 500, color: "var(--brand-ink)" }}>
              {c.playerRef ? <a href={`${setBase}/${c.playerRef}`} style={{ ...linkStyle, borderBottom: "1px solid var(--brand-line)" }}>{c.player}</a> : c.player}
              {cos.map((co) => (
                <React.Fragment key={co.ref + co.name}>
                  <span style={{ color: "var(--brand-fog)" }}> / </span>
                  <a href={`${setBase}/${co.ref}`} style={{ ...linkStyle, borderBottom: "1px solid var(--brand-line)" }}>{co.name}</a>
                </React.Fragment>
              ))}
            </span>
            {chip && (
              <span style={{
                flexShrink: 0, fontFamily: FONT_MONO, fontSize: 9, fontWeight: 700, letterSpacing: 0.5,
                color: "var(--brand-slate)", background: "var(--brand-track)", border: "1px solid var(--brand-line)",
                padding: "1px 5px", borderRadius: 3, whiteSpace: "nowrap",
              }}>{chip}</span>
            )}
            {availTag && (
              <span style={{
                flexShrink: 0, fontFamily: FONT_MONO, fontSize: 9, fontWeight: 700, letterSpacing: 0.3,
                color: "var(--brand-slate)", background: "var(--brand-track)", border: "1px solid var(--brand-line)",
                padding: "1px 5px", borderRadius: 3, whiteSpace: "nowrap",
              }}>{availTag}</span>
            )}
            {c.isRookie && (
              <span style={{
                flexShrink: 0, fontFamily: FONT_MONO, fontSize: 9, fontWeight: 700, letterSpacing: 0.5,
                color: "var(--brand-accent-deep)", background: "rgba(154,43,20,0.08)", border: "1px solid rgba(154,43,20,0.2)",
                padding: "1px 5px", borderRadius: 3,
              }}>RC</span>
            )}
            {c.team && <span className="max-[1180px]:basis-full max-[1180px]:text-left max-[1180px]:mt-0.5 min-[1180px]:basis-auto min-[1180px]:mt-0 min-[1180px]:text-right" style={{ fontSize: 13, color: "var(--brand-slate)", flexShrink: 0 }}>{c.team}</span>}
          </div>
          {soldCompsEnabled && c.insertSetId != null && c.playerId != null && (
            <LastSoldControl
              setId={setId}
              insertSetId={c.insertSetId}
              cardNumber={c.code}
              playerId={c.playerId}
              initial={c.lastSold ?? null}
              availableFrom={soldCompsAvailableFrom}
              onPriced={() => setPricedBump((n) => n + 1)}
            />
          )}
        </div>
        );
      })}
      {showAttribution && (
        <div style={{ padding: "6px 12px", fontFamily: FONT_MONO, fontSize: 9, color: "var(--brand-slate)", borderTop: "1px solid var(--brand-line)" }}>
          Sold prices from eBay sold listings via sold-comps
        </div>
      )}
    </div>
  );

  return (
    <SubsetCard
      name={subset.name}
      cardsCount={distinctCards}
      parallelsCount={pars.length}
      chips={chips}
      note={distinctCards === 0 ? (subset.note ?? null) : null}
      checklist={checklist}
      tableRows={tableRows}
      showNumbered={showNumbered}
    />
  );
}

// One-line, non-interactive notice shown once above the tabs while a set's sold
// prices are still gated by the release guard. Plain text — no border, no
// background, not focusable, no button semantics. `padding` matches the layout's
// content gutter so it lines up with the tabs below it.
function SoldCompsNotice({ text, className }: { text: string | null; className?: string }) {
  if (!text) return null;
  return (
    <p className={className} style={{ margin: 0, fontSize: 12, lineHeight: 1.4, color: "var(--brand-slate)" }}>
      {text}
    </p>
  );
}

function CardTypeTabContent({ tab, subsets, hasNumberedParallels, oddsResolver, setId, setSlug, soldCompsEnabled, soldCompsAvailableFrom = null, excludeNames }: {
  tab: CardTab; subsets: SubsetChecklist[];
  hasNumberedParallels: boolean;
  oddsResolver: (subsetName: string, parallelName: string) => { denom: number; format: string | null } | null;
  setId: number; setSlug?: string; soldCompsEnabled?: boolean; soldCompsAvailableFrom?: string | null;
  excludeNames?: Set<string>;
}) {
  const members = subsets.filter((s) => subsetInTab(s, tab, excludeNames));
  if (members.length === 0) return <EmptyTab label="No cards in this category" />;
  return (
    <div>
      {/* The card-type panel has no visible title, so carry the tab's label as a
          visually hidden <h2> — keeps the per-subset <h3>s from skipping a level. */}
      <h2 className="sr-only">{tab}</h2>
      {members.map((s) => (
        <SubsetSection
          key={s.name}
          subset={s}
          tab={tab}
          showNumbered={hasNumberedParallels}
          oddsFor={(parallelName) => oddsResolver(s.name, parallelName)}
          setId={setId}
          setSlug={setSlug}
          soldCompsEnabled={soldCompsEnabled}
          soldCompsAvailableFrom={soldCompsAvailableFrom}
        />
      ))}
    </div>
  );
}

/** A per-set featured tab: heading + intro + a linked, captioned image grid,
 *  then the featured subset(s) rendered as normal checklist sections. The subset
 *  lives only here (pulled out of its default card tab via subsetInTab), so no
 *  card renders twice. */
function FeatureTabContent({ config, subsets, hasNumberedParallels, oddsResolver, setId, setSlug, soldCompsEnabled, soldCompsAvailableFrom = null }: {
  config: FeatureTabConfig; subsets: SubsetChecklist[];
  hasNumberedParallels: boolean;
  oddsResolver: (subsetName: string, parallelName: string) => { denom: number; format: string | null } | null;
  setId: number; setSlug?: string; soldCompsEnabled?: boolean; soldCompsAvailableFrom?: string | null;
}) {
  const featured = config.subsetNames
    .map((n) => subsets.find((s) => s.name === n))
    .filter((s): s is SubsetChecklist => !!s);
  // Resolve each image's subject → that player's in-set athlete ref.
  const refBySubject = new Map<string, string>();
  for (const s of featured) for (const c of s.cards) {
    if (c.playerRef && !refBySubject.has(c.player)) refBySubject.set(c.player, c.playerRef);
  }
  const setBase = `/sets/${setSlug || setId}/athlete`;
  return (
    <div>
      <h2 style={{ fontFamily: FONT_DISPLAY, fontSize: 22, fontWeight: 600, color: "var(--brand-ink)", marginBottom: 8 }}>{config.label}</h2>
      <p style={{ fontSize: 14, color: "var(--brand-ink-soft)", lineHeight: 1.6, marginBottom: 18, maxWidth: 760 }}>{config.intro}</p>
      <div className="grid grid-cols-3 min-[700px]:grid-cols-4 min-[1180px]:grid-cols-5 gap-3 min-[700px]:gap-4" style={{ marginBottom: 28 }}>
        {config.images.map((img) => {
          const ref = refBySubject.get(img.subject);
          const inner = (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.file} alt={`${img.subject} MLB Debut Patch Autograph`} loading="lazy"
                style={{ width: "100%", aspectRatio: "5 / 7", objectFit: "cover", borderRadius: 6, display: "block", background: "var(--brand-track)", border: "1px solid var(--brand-line)" }} />
              <span style={{ display: "block", marginTop: 6, fontSize: 13, color: "var(--brand-ink-soft)", textAlign: "center", lineHeight: 1.3 }}>{img.subject}</span>
            </>
          );
          return ref ? (
            <a key={img.file} href={`${setBase}/${ref}`} style={{ display: "block", textDecoration: "none", color: "inherit" }}>{inner}</a>
          ) : (
            <div key={img.file}>{inner}</div>
          );
        })}
      </div>
      {featured.map((s) => (
        <SubsetSection
          key={s.name}
          subset={s}
          tab="Autograph Cards"
          showNumbered={hasNumberedParallels}
          oddsFor={(parallelName) => oddsResolver(s.name, parallelName)}
          setId={setId}
          setSlug={setSlug}
          soldCompsEnabled={soldCompsEnabled}
          soldCompsAvailableFrom={soldCompsAvailableFrom}
        />
      ))}
    </div>
  );
}

// ─── Main Component ─────────────────────────────────────────────────────────────

export function SetDetailClient({
  setName, sport, league, tier, releaseDate, setId, setSlug, sampleImageUrl,
  cards, cardTypes, parallelTypes, autographs, autoParallels, totalParallels, athleteCount,
  subjectLabel: subjectLabelProp, teamLabel: teamLabelProp,
  hasChecklist, hasNumberedParallels, hasBoxConfig, hasPackOdds,
  boxConfig, boxOffers, packOdds, entries, hasTeamData, breakSheetPlayers, parallelsList, autographSubsetNames, featuredArticle,
  aeoSummary, aboutNote, faqs, cardImages, toppsUrl, relatedLinks, subsets = [], soldCompsEnabled = false, soldCompsAvailableFrom = null, soldCompsNoticeText = null, liveBreaksEnabled = false, videoUrl = null, featureTab = null,
}: SetDetailClientProps) {
  const subjectLabel = subjectLabelProp ?? "Athletes";
  const teamLabel = teamLabelProp ?? "Team";
  const [tab, setTab] = useState<Tab>("Overview");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const tablistRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  function handleSetTabChange(t: Tab) {
    setTab(t);
    // Phone-only: bring the new tab's content to just below the sticky bars when
    // we're scrolled into the list. Geometry is tab-independent, so running it
    // synchronously here (after the state change) is correct.
    snapTabContentBelowSticky(tablistRef.current, contentRef.current);
    trackGaEvent("set_tab_click", {
      set_slug: setSlug ?? "",
      tab_name: t,
    });
  }

  const meta = useMemo(() => extractMeta(setName, sport), [setName, sport]);

  // Primary-format pack-odds lookup (nested → first format; flat → itself),
  // keyed by odds key. Used to resolve a subset's parallel pull odds for the
  // Pack Odds column. Single source; matching tolerates key composition.
  // Per-format normalized odds for the Pack Odds column, ordered by the buyer
  // preference above. A parallel's odds can live in only one format (e.g.
  // Sandglitter is jumbo-only, the Union Jack foils are London Mega-only), so
  // resolving against a single format dropped many parallels to "—". flat
  // (non-nested) pack_odds stays a single unlabeled format → renders as today.
  const oddsByFormat = useMemo<{ format: string | null; odds: Record<string, number> }[] | null>(() => {
    if (!packOdds) return null;
    try {
      const raw = JSON.parse(packOdds) as Record<string, unknown>;
      const firstVal = Object.values(raw)[0];
      const isNested = firstVal !== null && typeof firstVal === "object";
      if (!isNested) return [{ format: null, odds: normalizeOddsObj(raw) }];
      const nested = raw as Record<string, Record<string, unknown>>;
      const ordered = [
        ...ODDS_FORMAT_PREFERENCE.filter((f) => f in nested),
        ...Object.keys(nested).filter((f) => !ODDS_FORMAT_PREFERENCE.includes(f)),
      ];
      return ordered.map((f) => ({ format: f, odds: normalizeOddsObj(nested[f]) }));
    } catch { return null; }
  }, [packOdds]);

  const oddsResolver = useMemo(() => {
    return (subsetName: string, parallelName: string): { denom: number; format: string | null } | null => {
      if (!oddsByFormat) return null;
      const composed = `${subsetName} ${parallelName}`;
      for (const { format, odds } of oddsByFormat) {
        if (odds[composed] != null) return { denom: odds[composed], format };
        const found = findOddsKey(composed, Object.keys(odds));
        if (found && odds[found] != null) return { denom: odds[found], format };
      }
      return null;
    };
  }, [oddsByFormat]);

  // Subset's own (base-card) pull odds: the bare subset key, else "<subset> Base"
  // (some sets key the base card that way). Used by the unpublished-subsets block.
  const subsetBaseOdds = useMemo(() => {
    return (subsetName: string): { denom: number; format: string | null } | null => {
      if (!oddsByFormat) return null;
      for (const { format, odds } of oddsByFormat) if (odds[subsetName] != null) return { denom: odds[subsetName], format };
      const k = `${subsetName} Base`;
      for (const { format, odds } of oddsByFormat) if (odds[k] != null) return { denom: odds[k], format };
      return null;
    };
  }, [oddsByFormat]);

  // Dynamic tab list: Overview + any card-type tab with at least one subset that
  // has cards. A tab whose every subset is empty (checklist not yet published) is
  // hidden; its subsets surface in the Overview block below.
  // Featured-tab subsets are pulled out of their default card tab and shown in a
  // dedicated tab after Overview (setFeatureTabs.ts). featuredNames excludes them
  // everywhere subsetInTab is consulted, so no card renders in two tabs.
  const featuredNames = useMemo(() => new Set(featureTab?.subsetNames ?? []), [featureTab]);
  const featureCount = useMemo(() => {
    if (!featureTab) return 0;
    return subsets
      .filter((s) => featuredNames.has(s.name))
      .reduce((sum, s) => sum + countPhysicalCards(s.cards.map((c, i) => ({
        insertSetId: c.insertSetId ?? 0, cardNumber: c.code,
        appearanceId: c.appearanceId ?? -(i + 1), playerId: c.playerId, coPlayerIds: c.coPlayerIds,
      }))), 0);
  }, [featureTab, subsets, featuredNames]);
  const showFeatureTab = !!featureTab && featureCount > 0;

  const cardTabs = useMemo(
    () => CARD_TAB_ORDER.filter((t) => subsets.some((s) => subsetInTab(s, t, featuredNames) && s.cards.length > 0)),
    [subsets, featuredNames]
  );
  const tabList = useMemo<Tab[]>(
    () => ["Overview", ...(showFeatureTab && featureTab ? [featureTab.label] : []), ...cardTabs],
    [cardTabs, showFeatureTab, featureTab]
  );
  // If the active tab is no longer valid (e.g. hydration), fall back to Overview.
  const activeTab: Tab = tabList.includes(tab) ? tab : "Overview";

  // Distinct-card count per card tab (phone-only label suffix). Sums each member
  // subset's distinct physical cards — a multi-subject card shares one code, so
  // it counts once — matching the per-subset count the tab's content shows.
  const cardTabCounts = useMemo(() => {
    const m = new Map<CardTab, number>();
    for (const t of cardTabs) {
      const n = subsets
        .filter((s) => subsetInTab(s, t, featuredNames))
        .reduce((sum, s) => sum + countPhysicalCards(s.cards.map((c, i) => ({
          insertSetId: c.insertSetId ?? 0,
          cardNumber: c.code,
          appearanceId: c.appearanceId ?? -(i + 1),
          playerId: c.playerId,
          coPlayerIds: c.coPlayerIds,
        }))), 0);
      m.set(t, n);
    }
    return m;
  }, [cardTabs, subsets, featuredNames]);

  // Zero-card subsets whose every tab is hidden (not shown in any visible tab):
  // they surface in the Overview "Checklist not yet published" block instead.
  const unpublishedSubsets = useMemo(
    () => subsets.filter((s) =>
      s.cards.length === 0 &&
      !featuredNames.has(s.name) &&
      !CARD_TAB_ORDER.some((t) => subsetInTab(s, t, featuredNames) && cardTabs.includes(t))),
    [subsets, cardTabs, featuredNames]
  );

  const statItems = [
    { label: "Cards", value: cards },
    { label: "Card Types", value: cardTypes },
    { label: "Parallel Types", value: parallelTypes },
    { label: "Autographs", value: autographs },
    { label: "Auto Parallels", value: autoParallels },
    { label: "Total Parallels", value: totalParallels },
  ];

  const eyebrow = [
    league || sport,
    meta.manufacturer,
    meta.brand !== meta.manufacturer ? meta.brand : null,
    releaseDate ? formatDateShort(releaseDate) : null,
  ].filter(Boolean).join(" · ");

  // Odds are "absent" when pack_odds is NULL, empty, or an object with no keys.
  // Rendered once here (not inside the duplicated desktop/mobile blocks) so the
  // "notify me" form never appears twice on split-pane pages.
  const oddsAbsent = (() => {
    if (!packOdds || packOdds.trim() === "") return true;
    try {
      const o = JSON.parse(packOdds);
      return !o || typeof o !== "object" || Object.keys(o).length === 0;
    } catch {
      return false;
    }
  })();

  // Panini never publishes pack odds, so the "notify me when odds are added"
  // form is a false promise there — suppress it for Panini sets (odds absence
  // is permanent, not pending). Manufacturer is inferred from the set name.
  const oddsWillNeverPublish = meta.manufacturer === "Panini";

  return (
    <div style={{ background: "var(--brand-page)", minHeight: "100vh" }}>
      {oddsAbsent && !oddsWillNeverPublish && (
        <div style={{ padding: "16px 24px 0" }}>
          <SetOddsAlertForm setSlug={setSlug || String(setId)} />
        </div>
      )}
      {/* One responsive tree: a single column under 1180, a [425px 1fr] grid at
          1180+. The rail is rendered once (sidebar at 1180+, slide-up drawer
          below). Breakpoint-divergent spacing/sizes are expressed with Tailwind
          utilities; the rendered result matches the former desktop/mobile twins. */}
      <div className="grid min-[1180px]:grid-cols-[425px_1fr]" style={{ minHeight: "100vh" }}>
        {/* Athletes rail — one instance, sidebar / drawer */}
        <AthletesRailRegion drawerOpen={drawerOpen} onClose={() => setDrawerOpen(false)}
          entries={entries} hasTeamData={hasTeamData} setId={setId} setSlug={setSlug}
          subjectLabel={subjectLabel} teamLabel={teamLabel} sport={sport} />

        {/* Main column — min-w-0 lets this 1fr grid item shrink below its
            content's intrinsic width, so the card gallery scrolls internally
            instead of widening the whole page. */}
        <div className="flex flex-col min-w-0 [--appbar-h:67px]">
          {/* Mobile app bar (chrome: leaderboard drawer trigger + break sheet).
              Height is pinned to --appbar-h, the same variable the sticky tab bar
              uses for its `top`, so the two bars meet exactly and cannot drift. */}
          <div className="sticky top-0 z-10 flex items-center justify-between overflow-hidden min-[1180px]:hidden"
            style={{
              height: "var(--appbar-h)", padding: "12px 16px", borderBottom: "1px solid var(--brand-line)",
              background: "color-mix(in srgb, var(--brand-head) 92%, transparent)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)",
            }}>
            <button onClick={() => setDrawerOpen(true)}
              style={{
                display: "flex", alignItems: "center", gap: 6,
                background: "var(--brand-card)", border: "1px solid var(--brand-line)", borderRadius: 8,
                padding: "8px 12px", fontSize: 16, fontWeight: 500, color: "var(--brand-ink)",
              }}>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128H5.228A2 2 0 0 1 3 17.208V5.792A2 2 0 0 1 5.228 3.872h13.544A2 2 0 0 1 21 5.792v6.625M12 10.5a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Z" />
              </svg>
              Leaderboard
            </button>
            <BreakSheetLink slug={setSlug} setName={setName} sport={sport} league={league} players={breakSheetPlayers} />
          </div>

          {/* Hero */}
          <div className="px-4 pt-[18px] pb-[14px] min-[1180px]:px-9 min-[1180px]:py-[30px]" style={{ background: "var(--brand-card)", borderBottom: "1px solid var(--brand-line)" }}>
            <div className="flex items-start gap-4 min-[1180px]:grid min-[1180px]:items-center min-[1180px]:gap-8" style={{
              gridTemplateColumns: sampleImageUrl ? "140px 1fr 280px" : "1fr 280px",
            }}>
              {/* Featured card */}
              {sampleImageUrl && (
                <div className="flex-shrink-0 min-[1180px]:flex min-[1180px]:items-center min-[1180px]:justify-center">
                  <img src={sampleImageUrl} alt={setName}
                    className="object-cover w-[78px] h-[108px] shadow-[0_8px_18px_rgba(15,15,14,0.18)] min-[1180px]:w-[122px] min-[1180px]:h-[172px] min-[1180px]:shadow-[0_12px_28px_rgba(15,15,14,0.18)]"
                    style={{ transform: "rotate(-3deg)" }} />
                </div>
              )}
              {/* Title block */}
              <div className="flex-1 min-w-0 min-[1180px]:flex-none min-[1180px]:min-w-0">
                <div className="text-[9px] tracking-[2px] min-[1180px]:text-[10px] min-[1180px]:tracking-[2.4px]" style={{ fontFamily: FONT_MONO, fontWeight: 600, color: "var(--brand-slate)", textTransform: "uppercase" }}>
                  {eyebrow}
                </div>
                <h1 className="text-[24px] leading-[1.1] tracking-[-0.6px] mt-[6px] mb-[8px] min-[1180px]:text-[34px] min-[1180px]:leading-[1.02] min-[1180px]:tracking-[-1.2px] min-[1180px]:mt-[8px] min-[1180px]:mb-[12px]" style={{
                  fontFamily: "var(--brand-font-head)", fontSynthesisWeight: "none", fontWeight: 400, color: "var(--brand-ink)",
                }}>{setName}</h1>
                <div className="flex flex-wrap items-center gap-1.5 min-[1180px]:gap-2">
                  <span className="px-[7px] py-[3px] min-[1180px]:px-[9px] min-[1180px]:py-1" style={{ fontSize: 16, fontWeight: 500, borderRadius: 4, border: "1px solid var(--brand-line)", color: "var(--brand-ink-soft)" }}>
                    {sport}
                  </span>
                  {league && (
                    <span className="px-[7px] py-[3px] min-[1180px]:px-[9px] min-[1180px]:py-1" style={{ fontSize: 16, fontWeight: 500, borderRadius: 4, border: "1px solid var(--brand-line)", color: "var(--brand-ink-soft)" }}>
                      {league}
                    </span>
                  )}
                  {meta.manufacturer && (
                    <span className="hidden min-[1180px]:inline-block px-[9px] py-1" style={{ fontSize: 16, fontWeight: 600, borderRadius: 4, background: "var(--brand-ink)", color: "var(--brand-page)" }}>
                      {meta.manufacturer}
                    </span>
                  )}
                  <span style={{ fontSize: 16, color: "var(--brand-slate)" }}>
                    {athleteCount.toLocaleString()} {subjectLabel.toLowerCase()}<span className="hidden min-[1180px]:inline"> tracked</span>
                  </span>
                </div>
              </div>
              {/* Coverage card — desktop hero only (chrome; hidden under 1180 to
                  match today's phone layout, which carries break-sheet in the app bar) */}
              <div className="hidden min-[1180px]:block">
                <CoverageCard
                  hasChecklist={hasChecklist} hasNumberedParallels={hasNumberedParallels}
                  hasBoxConfig={hasBoxConfig} hasPackOdds={hasPackOdds}
                  breakSheetPlayers={breakSheetPlayers} setName={setName} sport={sport} league={league}
                  setSlug={setSlug}
                />
              </div>
            </div>
          </div>

          {/* Stat strip */}
          <StatStrip items={statItems} />

          {/* Pre-release sold-prices notice (once, above the tabs) */}
          <SoldCompsNotice text={soldCompsNoticeText} className="pt-3 pb-0 px-4 min-[1180px]:px-9" />

          {/* Primary tabs — sticky below the site header on scroll */}
          <div ref={tablistRef} role="tablist" className="sticky z-[5] top-[var(--appbar-h)] px-4 overflow-x-auto no-scrollbar flex whitespace-nowrap max-[1180px]:overflow-y-hidden max-[1180px]:overscroll-x-contain min-[1180px]:z-20 min-[1180px]:top-0 min-[1180px]:px-9" style={{
            background: "var(--brand-page)", borderBottom: "1px solid var(--brand-line)",
          }}>
            {tabList.map((t) => {
              const count = featureTab && t === featureTab.label ? featureCount : cardTabCounts.get(t as CardTab);
              return (
              <button key={t} role="tab" aria-selected={activeTab === t}
                onClick={() => handleSetTabChange(t)}
                className={`shrink-0 px-[14px] py-4 transition-none border-b-0 min-[1180px]:py-[14px] min-[1180px]:px-5 min-[1180px]:border-b-2 min-[1180px]:-mb-px min-[1180px]:transition-all min-[1180px]:duration-150 ${activeTab === t ? "border-[color:var(--brand-accent)] shadow-[inset_0_-3px_0_var(--brand-accent)] min-[1180px]:shadow-none" : "border-transparent"}`}
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 16, fontWeight: activeTab === t ? 600 : 500,
                  color: activeTab === t ? "var(--brand-ink)" : "var(--brand-slate)",
                  background: "transparent", cursor: "pointer",
                }}>
                {t}
                {count != null && (
                  <span style={{ fontWeight: 400, color: "var(--brand-slate)" }}> ({count.toLocaleString()})</span>
                )}
              </button>
              );
            })}
          </div>

          {/* Content area */}
          <div ref={contentRef} className="p-4 min-[1180px]:px-9 min-[1180px]:pt-7 min-[1180px]:pb-[60px]">
            {activeTab === "Overview" ? (
              <OverviewContent boxConfig={boxConfig} boxOffers={boxOffers} setSlug={setSlug ?? ""} cards={cards} cardTypes={cardTypes}
                parallelTypes={parallelTypes} autographs={autographs} autoParallels={autoParallels}
                totalParallels={totalParallels} athleteCount={athleteCount} releaseDate={releaseDate}
                hasChecklist={hasChecklist} hasNumberedParallels={hasNumberedParallels}
                hasBoxConfig={hasBoxConfig} hasPackOdds={hasPackOdds} subjectLabel={subjectLabel}
                featuredArticle={featuredArticle} setName={setName} aeoSummary={aeoSummary} aboutNote={aboutNote} faqs={faqs} cardImages={cardImages} toppsUrl={toppsUrl} relatedLinks={relatedLinks} subsets={subsets} packOdds={packOdds} liveBreaksEnabled={liveBreaksEnabled} videoUrl={videoUrl}
                unpublishedSubsets={unpublishedSubsets} oddsResolver={oddsResolver} baseOddsResolver={subsetBaseOdds} />
            ) : showFeatureTab && featureTab && activeTab === featureTab.label ? (
              <FeatureTabContent config={featureTab} subsets={subsets} hasNumberedParallels={hasNumberedParallels}
                oddsResolver={oddsResolver} setId={setId} setSlug={setSlug ?? undefined}
                soldCompsEnabled={soldCompsEnabled} soldCompsAvailableFrom={soldCompsAvailableFrom} />
            ) : (
              <CardTypeTabContent tab={activeTab as CardTab} subsets={subsets}
                hasNumberedParallels={hasNumberedParallels} oddsResolver={oddsResolver} setId={setId} setSlug={setSlug ?? undefined} soldCompsEnabled={soldCompsEnabled} soldCompsAvailableFrom={soldCompsAvailableFrom} excludeNames={featuredNames} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
