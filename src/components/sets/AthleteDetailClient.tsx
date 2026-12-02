"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import type { LeaderboardRow, InsertSetDetail } from "./types";
import { PackOddsCalculator, type PackOddsSlot, type BoxFormat } from "@/components/PackOddsCalculator";
import { LiveBreaksAthlete } from "./LiveBreaks";
import { getNBAHeadshotUrl } from "@/lib/nba-headshot";
import { getUFCHeadshotUrl } from "@/lib/ufc-headshot";
import { getMLBHeadshotUrl } from "@/lib/mlb-headshot";
import { snapTabContentBelowSticky } from "@/lib/mobileTabScroll";
import { trackEvent } from "@/lib/trackEvent";
import { trackEvent as trackGaEvent } from "@/lib/analytics";
import { getTeamLogo } from "@/lib/utils/teamLogo";
import { label as boxLabel } from "@/lib/boxLabels";
import { buildOrderedFormats, resolveOddsRow } from "@/lib/athleteOddsResolver";
import { formatAvailabilityTag } from "./SetDetailClient";
import { ParallelOddsTable, type OddsTableRow, type OddsTableAppearance } from "./ParallelOddsTable";
import { FLAT_FORMAT_KEY } from "@/lib/athleteSubsetChips";
import { buildEbaySearchUrl } from "@/lib/ebay/searchUrl";

// ─── Constants ──────────────────────────────────────────────────────────────────

const FONT_DISPLAY = "var(--cl-font-display), 'Inter Tight', sans-serif";
const FONT_MONO = "var(--cl-font-mono), 'JetBrains Mono', ui-monospace, monospace";

type Tab = "Overview" | "Card Types" | "Base Parallels" | "Inserts" | "Autographs" | "Also Featured In";
type SortKey = "totalCards" | "autographs" | "inserts" | "numberedParallels";
const TABS: Tab[] = ["Overview", "Card Types", "Base Parallels", "Inserts", "Autographs", "Also Featured In"];
const SORT_CHIPS: { key: SortKey; label: string }[] = [
  { key: "totalCards", label: "Total Cards" },
  { key: "autographs", label: "Autos" },
  { key: "inserts", label: "Inserts" },
  { key: "numberedParallels", label: "Numbered" },
];

// ─── Types ──────────────────────────────────────────────────────────────────────

interface OtherSet {
  id: number;
  name: string;
  slug: string | null;
  sport: string;
  totalCards: number;
  autographs: number;
  parallels: number;
}

export interface AthleteDetailClientProps {
  // Athlete identity
  athleteName: string;
  athleteId: number;
  athleteSlug: string | null;
  teams: string[];
  hasRookie: boolean;
  nbaPlayerId: number | null;
  ufcImageUrl: string | null;
  mlbPlayerId: number | null;
  imageUrl: string | null;
  // Set context
  setName: string;
  setSlug: string;
  setId: number;
  sport: string;
  league: string | null;
  // Stats
  cardTypes: number;
  totalCards: number;
  autographs: number;
  autoParallels: number;
  numberedParallels: number;
  oneOfOnes: number;
  // Data
  insertSets: InsertSetDetail[];
  otherSets: OtherSet[];
  // Pack odds and box config (raw JSON)
  packOddsJson: string | null;
  boxConfigJson: string | null;
  epnCampaignId: string | null;
  // Break Hit Calculator
  packOddsSlotsByFormat: Record<string, PackOddsSlot[]>;
  boxFormats: BoxFormat[];
  totalAutoCards: number;
  playerAutoCards: number;
  hasBreakCalc: boolean;
  // Leaderboard
  entries: LeaderboardRow[];
  hasTeamData: boolean;
  subjectLabel?: string;
  subjectRole?: string;
  teamLabel?: string;
  /** Live-breaks feature flag (LIVE_BREAKS_ENABLED). Off → the breaks block never mounts. */
  liveBreaksEnabled?: boolean;
  /** Canonical master-page URL (Stage 2) + name, or null if unresolved. */
  masterHref?: string | null;
  masterName?: string | null;
}

// ─── Helpers ────────────────────────────────────────────────────────────────────

function InitialsAvatar({ name, size = 30 }: { name: string; size?: number }) {
  const initials = name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();
  return (
    <div className="rounded-full flex items-center justify-center flex-shrink-0"
      style={{ width: size, height: size, background: "var(--brand-empty)", color: "var(--brand-fog)", fontSize: size * 0.35, fontWeight: 600 }}>
      {initials}
    </div>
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

function parallelTone(name: string): string {
  const l = name.toLowerCase();
  if (l.includes("gold") || l.includes("superfractor")) return "#B8860B";
  if (l.includes("red")) return "var(--brand-accent-deep)";
  if (l.includes("black")) return "#1A1A1A";
  if (l.includes("green")) return "var(--brand-ok)";
  if (l.includes("blue") || l.includes("aqua") || l.includes("teal")) return "#1E6B8A";
  if (l.includes("orange")) return "#C28A18";
  if (l.includes("purple")) return "#6B3FA0";
  return "var(--brand-slate)";
}

// ─── Athletes Rail ──────────────────────────────────────────────────────────────

function TeamLogoAvatar({ teamName, sport, size = 24 }: { teamName: string; sport: string; size?: number }) {
  const src = getTeamLogo(teamName, sport);
  const [err, setErr] = useState(false);
  if (!src || err) return <InitialsAvatar name={teamName} size={size} />;
  return <img src={src} alt={`${teamName} logo`} width={size} height={size}
    loading="lazy" decoding="async" className="flex-shrink-0"
    onError={() => setErr(true)} style={{ width: size, height: size, objectFit: "contain" }} />;
}

function AthletesRail({ entries, hasTeamData, setId, setSlug, currentAthleteId, subjectLabel = "Athletes", teamLabel = "Team", sport = "" }: {
  entries: LeaderboardRow[]; hasTeamData: boolean; setId: number; setSlug: string; currentAthleteId: number; subjectLabel?: string; teamLabel?: string; sport?: string;
}) {
  const [sortKey, setSortKey] = useState<SortKey>("totalCards");
  const [rookiesOnly, setRookiesOnly] = useState(false);
  const [viewMode, setViewMode] = useState<"athletes" | "teams">("athletes");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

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

  const teamRows = useMemo(() => {
    if (viewMode !== "teams") return [];
    const map = new Map<string, { team: string; athleteCount: number; totalCards: number; autographs: number; inserts: number; numberedParallels: number }>();
    const source = query.trim()
      ? entries.filter((e) => e.name.toLowerCase().includes(query.trim().toLowerCase()) || (e.team?.toLowerCase().includes(query.trim().toLowerCase())))
      : entries;
    for (const e of source) {
      const t = e.team ?? "Unknown";
      if (!map.has(t)) map.set(t, { team: t, athleteCount: 0, totalCards: 0, autographs: 0, inserts: 0, numberedParallels: 0 });
      const r = map.get(t)!;
      r.athleteCount++; r.totalCards += e.totalCards; r.autographs += e.autographs; r.inserts += e.inserts; r.numberedParallels += e.numberedParallels;
    }
    return Array.from(map.values()).sort((a, b) => b[sortKey] - a[sortKey] || a.team.localeCompare(b.team));
  }, [entries, query, sortKey, viewMode]);

  const teamCount = useMemo(() => new Set(entries.map((e) => e.team).filter(Boolean)).size, [entries]);
  const visible = showAll ? filtered : filtered.slice(0, 50);

  return (
    <div className="flex flex-col h-full" style={{ background: "var(--brand-card)" }}>
      {hasTeamData && (
        <div className="shrink-0 flex" style={{ borderBottom: "1px solid var(--brand-line)", padding: "0 18px" }}>
          {([["athletes", `${subjectLabel} (${entries.length})`], ["teams", `${teamLabel}s (${teamCount})`]] as const).map(([mode, label]) => (
            <button key={mode} onClick={() => { setViewMode(mode); setShowAll(false); }}
              style={{
                padding: "12px 16px", fontFamily: FONT_DISPLAY, fontSize: 16,
                fontWeight: viewMode === mode ? 600 : 500,
                color: viewMode === mode ? "var(--brand-ink)" : "var(--brand-slate)",
                borderBottom: viewMode === mode ? "2px solid var(--brand-accent)" : "2px solid transparent",
                marginBottom: -1, background: "transparent", cursor: "pointer", transition: "all 150ms",
              }}>{label}</button>
          ))}
        </div>
      )}
      <div className="shrink-0 space-y-3" style={{ padding: "14px 18px 12px" }}>
        <div className="relative">
          <svg className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none" style={{ color: "var(--brand-slate)" }}
            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
          <input type="text" value={query} onChange={(e) => setQuery(e.target.value)}
            placeholder={viewMode === "teams" ? `Search ${teamLabel.toLowerCase()}s…` : `Search ${subjectLabel.toLowerCase()}…`}
            autoComplete="off" spellCheck={false} className="w-full outline-none"
            style={{ background: "var(--brand-track)", borderRadius: 8, padding: "7px 10px 7px 30px", fontSize: 16, border: "none", color: "var(--brand-ink)" }} />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {SORT_CHIPS.map((chip) => (
            <button key={chip.key} onClick={() => setSortKey(chip.key)}
              style={{
                borderRadius: 4, padding: "4px 9px", fontSize: 16, fontWeight: 500,
                background: sortKey === chip.key ? "var(--brand-ink)" : "transparent",
                color: sortKey === chip.key ? "var(--brand-page)" : "var(--brand-ink-soft)",
                border: sortKey === chip.key ? "1px solid var(--brand-ink)" : "1px solid var(--brand-line)",
              }}>{chip.label}</button>
          ))}
        </div>
        {viewMode === "athletes" && (
          <label className="flex items-center gap-1.5 cursor-pointer" style={{ fontSize: 16, color: "var(--brand-ink-soft)" }}>
            <input type="checkbox" checked={rookiesOnly} onChange={() => setRookiesOnly((v) => !v)} style={{ accentColor: "var(--brand-ink)" }} />
            Rookies only
          </label>
        )}
      </div>
      <div className="shrink-0 flex justify-between items-center" style={{
        padding: "6px 18px", borderBottom: "1px solid var(--brand-line)",
        fontFamily: FONT_MONO, fontSize: 9, fontWeight: 600, letterSpacing: 1.6, color: "var(--brand-slate)", textTransform: "uppercase",
      }}>
        <span>{viewMode === "teams" ? teamLabel.toUpperCase() : "ATHLETE"}</span>
        <span>{SORT_CHIPS.find((c) => c.key === sortKey)?.label}</span>
      </div>
      <div className="flex-1 overflow-y-auto">
        {viewMode === "athletes" ? (
          visible.length === 0 ? <p className="text-center py-8" style={{ fontSize: 16, color: "var(--brand-slate)", fontStyle: "italic" }}>No {subjectLabel.toLowerCase()} match.</p> : (
            <>
              {visible.map((entry, idx) => {
                const isActive = entry.id === currentAthleteId;
                return (
                  <Link key={entry.id} href={`/sets/${setSlug || setId}/athlete/${entry.slug || entry.id}`}
                    // Search selection → "search" only when a query is active; the
                    // page visit itself is counted as a "view" on mount.
                    onClick={() => { if (query.trim()) trackEvent(entry.id, "search"); }}
                    className="flex items-center gap-2 transition-colors"
                    style={{
                      padding: "9px 18px", borderBottom: "1px solid var(--brand-line)", textDecoration: "none",
                      background: isActive ? "var(--brand-line)" : "transparent",
                      borderLeft: isActive ? "2px solid var(--brand-ink)" : "2px solid transparent",
                    }}>
                    <span style={{ fontFamily: FONT_MONO, fontSize: 16, color: "var(--brand-slate)", width: 18, textAlign: "right", flexShrink: 0 }}>{idx + 1}</span>
                    <PlayerAvatar name={entry.name} nbaPlayerId={entry.nbaPlayerId} ufcImageUrl={entry.ufcImageUrl}
                      mlbPlayerId={entry.mlbPlayerId} imageUrl={entry.imageUrl} size={30} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="truncate" style={{ fontSize: 16, fontWeight: 500, color: "var(--brand-ink)" }}>{entry.name}</span>
                        {entry.isRookie && (
                          <span className="shrink-0" style={{ background: "var(--brand-accent)", color: "var(--brand-head)", fontSize: 9, fontWeight: 700, padding: "1px 5px", borderRadius: 2 }}>RC</span>
                        )}
                      </div>
                      {hasTeamData && entry.team && <p className="truncate" style={{ fontSize: 16, color: "var(--brand-slate)", marginTop: 1 }}>{entry.team}</p>}
                    </div>
                    <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 600, color: "var(--brand-ink)", flexShrink: 0 }}>{entry[sortKey].toLocaleString()}</span>
                  </Link>
                );
              })}
              {!showAll && filtered.length > 50 && <button onClick={() => setShowAll(true)} className="w-full py-3" style={{ fontSize: 16, fontWeight: 600, color: "var(--brand-ink)" }}>Show all {filtered.length} {subjectLabel.toLowerCase()}</button>}
            </>
          )
        ) : (
          teamRows.length === 0 ? <p className="text-center py-8" style={{ fontSize: 16, color: "var(--brand-slate)", fontStyle: "italic" }}>No teams match.</p> : (
            (showAll ? teamRows : teamRows.slice(0, 50)).map((tr, idx) => (
              <Link key={tr.team} href={`/sets/${setSlug || setId}/team/${tr.team.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`}
                className="flex items-center gap-2 transition-colors"
                style={{ padding: "9px 18px", borderBottom: "1px solid var(--brand-line)", textDecoration: "none" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--brand-track)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}>
                <span style={{ fontFamily: FONT_MONO, fontSize: 16, color: "var(--brand-slate)", width: 18, textAlign: "right", flexShrink: 0 }}>{idx + 1}</span>
                <TeamLogoAvatar teamName={tr.team} sport={sport} size={30} />
                <div className="flex-1 min-w-0">
                  <span className="truncate block" style={{ fontSize: 16, fontWeight: 500, color: "var(--brand-ink)" }}>{tr.team}</span>
                  <p className="truncate" style={{ fontSize: 16, color: "var(--brand-slate)", marginTop: 1 }}>{tr.athleteCount} {tr.athleteCount === 1 ? "Athlete" : "Athletes"}</p>
                </div>
                <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 600, color: "var(--brand-ink)", flexShrink: 0 }}>{tr[sortKey].toLocaleString()}</span>
              </Link>
            ))
          )
        )}
      </div>
    </div>
  );
}

// ─── Insert Sets Accordion (Overview Tab) ───────────────────────────────────────

function InsertSetsAccordion({ insertSets, setSlug, setId }: {
  insertSets: InsertSetDetail[]; setSlug: string; setId: number;
}) {
  const [openSet, setOpenSet] = useState<string | null>(insertSets[0]?.insertSetName ?? null);

  return (
    <div>
      <h2 style={{ fontFamily: FONT_DISPLAY, fontSize: 16, fontWeight: 600, color: "var(--brand-ink)", marginBottom: 12 }}>
        Card Types ({insertSets.length})
      </h2>
      <div style={{ border: "1px solid var(--brand-line)", borderRadius: 8, overflow: "hidden" }}>
        {insertSets.map((is) => {
          const isOpen = openSet === is.insertSetName;
          return (
            <div key={is.insertSetId} style={{ borderBottom: "1px solid var(--brand-line)" }}>
              <button onClick={() => setOpenSet(isOpen ? null : is.insertSetName)}
                className="w-full flex items-center justify-between"
                style={{ padding: "14px 18px", background: "var(--brand-card)", textAlign: "left", cursor: "pointer", border: "none" }}>
                <span style={{ fontSize: 16, fontWeight: 500, color: "var(--brand-ink)" }}>{is.insertSetName}</span>
                <div className="flex items-center gap-3">
                  <span style={{ fontFamily: FONT_MONO, fontSize: 16, color: "var(--brand-slate)" }}>
                    {is.appearances.length} card{is.appearances.length !== 1 ? "s" : ""} · {is.parallels.length} parallels
                  </span>
                  <svg style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0)", transition: "transform 150ms" }}
                    width={12} height={12} fill="none" viewBox="0 0 24 24" stroke="var(--brand-slate)" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                  </svg>
                </div>
              </button>
              {isOpen && (
                <div style={{ padding: "0 18px 14px", background: "var(--brand-card)" }}>
                  {is.appearances.map((app) => (
                    <div key={`${is.insertSetId}-${app.cardNumber}`} style={{ padding: "8px 0", borderTop: "1px solid var(--brand-line)" }}>
                      <div className="flex items-center gap-2">
                        <span style={{
                          fontFamily: FONT_MONO, fontSize: 16, fontWeight: 600,
                          background: "var(--brand-track)", padding: "3px 7px", borderRadius: 3, color: "var(--brand-ink)",
                        }}>#{app.cardNumber}</span>
                        <span style={{ fontSize: 16, color: "var(--brand-ink-soft)" }}>{app.team}</span>
                        {app.subsetTag && <span style={{ fontSize: 16, color: "var(--brand-slate)" }}>({app.subsetTag})</span>}
                        {formatAvailabilityTag(app.formats) && (
                          <span style={{
                            fontFamily: FONT_MONO, fontSize: 10, fontWeight: 700, letterSpacing: 0.3,
                            color: "var(--brand-slate)", background: "var(--brand-track)", border: "1px solid var(--brand-line)",
                            padding: "1px 6px", borderRadius: 3, whiteSpace: "nowrap",
                          }}>{formatAvailabilityTag(app.formats)}</span>
                        )}
                      </div>
                      {is.parallels.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {is.parallels.map((p) => (
                            <span key={p.id} style={{
                              fontSize: 16, fontWeight: 500, padding: "3px 8px", borderRadius: 4,
                              background: parallelTone(p.name) + "18", color: parallelTone(p.name),
                              border: `1px solid ${parallelTone(p.name)}30`,
                            }}>
                              {p.name}{p.printRun != null ? ` /${p.printRun}` : ""}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Shared Odds Helpers ─────────────────────────────────────────────────────────

const BOX_FORMAT_ORDER = [
  { key: "hobby", label: "Hobby" },
  { key: "fdi", label: "FDI" },
  { key: "jumbo", label: "Jumbo" },
  { key: "breakers_delight", label: "Breaker's" },
  { key: "value_se", label: "Value" }, { key: "value_ea", label: "Value" },
  { key: "value_cee", label: "Value" }, { key: "value", label: "Value" },
  { key: "mega_se", label: "Mega" }, { key: "mega_ea", label: "Mega" },
  { key: "mega_cee", label: "Mega" }, { key: "mega", label: "Mega" },
  { key: "hanger_se", label: "Hanger" }, { key: "hanger_ea", label: "Hanger" },
  { key: "hanger", label: "Hanger" },
  { key: "fanatics", label: "Fanatics" },
  { key: "sapphire", label: "Sapphire" },
];

// ─── Subset tab (shared checklist table + eBay affiliate column) ─────────────────

function AthleteShopDisclosure() {
  return (
    <p style={{ fontSize: 12, color: "var(--brand-slate)", marginTop: 4 }}>
      Checklist² earns a commission on qualifying eBay purchases through these links.
    </p>
  );
}

/**
 * One athlete tab (Card Types / Base Parallels / Inserts / Autographs). Groups the
 * player's rows by subset in set-page order and renders each with the shared
 * SubsetCard + ParallelTable (identical to the set page) plus an eBay affiliate
 * column. The format chip strip selects which format's odds show; there is no
 * per-box computation.
 */
function AthleteSubsetTab({ insertSets, packOddsJson, playerName, setName, setId, athleteId, epnCampaignId }: {
  insertSets: InsertSetDetail[]; packOddsJson: string | null;
  playerName: string; setName: string; setId: number; athleteId: number; epnCampaignId: string | null;
}) {
  const [activeIdx, setActiveIdx] = useState(0);

  const formats = useMemo(() => {
    const fmts: { key: string; label: string }[] = [];
    if (packOddsJson) {
      try {
        const raw = JSON.parse(packOddsJson);
        const firstVal = Object.values(raw)[0];
        if (typeof firstVal === "object" && firstVal !== null) {
          const seen = new Set<string>();
          for (const key of Object.keys(raw)) {
            const label = boxLabel(key);
            if (!seen.has(label)) { seen.add(label); fmts.push({ key, label }); }
          }
        } else {
          fmts.push({ key: "hobby", label: "Hobby" });
        }
      } catch { /* ignore */ }
    }
    return fmts;
  }, [packOddsJson]);

  const activeFormat = formats[activeIdx] ?? formats[0];

  // All formats as {key, odds}, ordered: the selected chip's format first (so it
  // is "tried first"), then ODDS_FORMAT_PREFERENCE order, then any remaining
  // formats in their JSON order. Flat (non-nested) pack_odds → one unlabeled
  // format. A row resolves against the first format in this list that carries
  // its key; the figure is tagged when that format isn't the selected one.
  const orderedFormats = useMemo(
    () => buildOrderedFormats(packOddsJson, activeFormat?.key ?? null),
    [packOddsJson, activeFormat]
  );
  // Flat (non-nested) pack_odds → a single unnamed format: no format chips.
  const isFlatOdds = orderedFormats.length === 1 && orderedFormats[0]?.key === FLAT_FORMAT_KEY;

  const resolveRow = (subset: string, parallelName: string | null) =>
    resolveOddsRow(orderedFormats, subset, parallelName);

  const subsets = useMemo(() => [...insertSets].sort((a, b) => a.insertSetId - b.insertSetId), [insertSets]);
  if (subsets.length === 0) return (
    <div style={{ padding: "40px 20px", textAlign: "center", fontSize: 16, fontStyle: "italic", color: "var(--brand-slate)" }}>
      No cards in this category
    </div>
  );

  return (
    <div className="space-y-4">
      {formats.length > 1 && (
        <div className="flex flex-wrap gap-1.5">
          {formats.map((f, i) => (
            <button key={f.key} onClick={() => setActiveIdx(i)}
              style={{
                borderRadius: 999, padding: "7px 12px", fontSize: 16, fontWeight: 600,
                background: i === activeIdx ? "var(--brand-ink)" : "var(--brand-card)",
                color: i === activeIdx ? "var(--brand-page)" : "var(--brand-ink-soft)",
                border: i === activeIdx ? "1px solid var(--brand-ink)" : "1px solid var(--brand-line)",
              }}>{f.label}</button>
          ))}
        </div>
      )}

      {subsets.map((is) => {
        const isBaseSubset = /^base cards/i.test(is.insertSetName);
        const hasBaseParallel = is.parallels.some((p) => p.name.toLowerCase() === "base");
        const shopFor = (parallel: string, printRun: number | null, parallelId: number | null) =>
          buildEbaySearchUrl({
            setName, player: playerName, subset: isBaseSubset ? null : is.insertSetName,
            parallel, printRun, athleteId, setId, insertSetId: is.insertSetId, parallelId,
          }, epnCampaignId);

        const rows: OddsTableRow[] = [];
        if (!hasBaseParallel) {
          rows.push({ name: "Base", printRun: null, exclusivity: null, resolved: resolveRow(is.insertSetName, null), shopUrl: shopFor("Base", null, null) });
        }
        for (const p of is.parallels) {
          rows.push({ name: p.name, printRun: p.printRun, exclusivity: p.exclusivity ?? null, resolved: resolveRow(is.insertSetName, p.name), shopUrl: shopFor(p.name, p.printRun, p.id) });
        }

        const appearances: OddsTableAppearance[] = is.appearances.map((app) => ({
          cardNumber: app.cardNumber, team: app.team, isRookie: app.isRookie,
        }));

        return (
          <ParallelOddsTable
            key={is.insertSetId}
            subsetName={is.insertSetName}
            cardsCount={is.appearances.length}
            parallelsCount={is.parallels.length}
            athleteName={playerName}
            appearances={appearances}
            rows={rows}
            selectedFormatKey={activeFormat?.key ?? null}
            flat={isFlatOdds}
            showEbay={!!epnCampaignId}
          />
        );
      })}

      {/* Disclosure sits directly below the subset tables, shown only when the
          eBay column is present (i.e. affiliate links were generated). */}
      {epnCampaignId && <AthleteShopDisclosure />}
    </div>
  );
}


// ─── Also Featured In ───────────────��───────────────────────────────────────────

function AlsoFeaturedIn({ otherSets }: { otherSets: OtherSet[] }) {
  if (otherSets.length === 0) return (
    <div style={{ padding: "40px 20px", textAlign: "center", fontSize: 16, fontStyle: "italic", color: "var(--brand-slate)" }}>
      Not featured in any other sets
    </div>
  );

  // One table, rendered once. At 1180+ it is the original 5-column table
  // (SET / SPORT / CARDS / AUTOS / PARALLELS). Under 1180 each row reflows to a
  // card with CSS (display:block), the header is hidden and each stat cell shows
  // an inline label. Every value — the sport included — is in the DOM exactly once.
  const dataCell = "block min-[1180px]:table-cell min-[1180px]:text-right min-[1180px]:py-3 min-[1180px]:px-[10px]";
  const miniLabel = "min-[1180px]:hidden mr-1.5";
  const miniLabelStyle: React.CSSProperties = { fontFamily: FONT_MONO, fontSize: 9, fontWeight: 600, letterSpacing: 1.6, color: "var(--brand-slate)", textTransform: "uppercase" };
  return (
    <table className="w-full" style={{ fontSize: 16 }}>
      <thead className="hidden min-[1180px]:table-header-group">
        <tr>
          {["SET", "SPORT", "CARDS", "AUTOS", "PARALLELS"].map((h, i) => (
            <th key={h} style={{
              textAlign: i === 0 ? "left" : "right", padding: "10px",
              fontFamily: FONT_MONO, fontSize: 9, fontWeight: 600, letterSpacing: 1.6,
              color: "var(--brand-slate)", borderBottom: "1px solid var(--brand-line)", textTransform: "uppercase",
            }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {otherSets.map((s) => (
          <tr key={s.id}
            className="block mb-2 rounded-[10px] border border-[color:var(--brand-line)] bg-[var(--brand-card)] px-[14px] py-3 min-[1180px]:table-row min-[1180px]:mb-0 min-[1180px]:rounded-none min-[1180px]:border-0 min-[1180px]:border-b min-[1180px]:border-[color:var(--brand-line)] min-[1180px]:bg-transparent min-[1180px]:p-0">
            <td className="block min-[1180px]:table-cell min-[1180px]:py-3 min-[1180px]:px-[10px]">
              <Link href={`/sets/${s.slug ?? s.id}`} style={{ color: "var(--brand-ink)", fontWeight: 500, textDecoration: "none" }}>
                {s.name}
              </Link>
            </td>
            <td className="block min-[1180px]:table-cell min-[1180px]:text-right min-[1180px]:py-3 min-[1180px]:px-[10px]" style={{ color: "var(--brand-slate)" }}>{s.sport}</td>
            <td className={`${dataCell} mt-2 min-[1180px]:mt-0`} style={{ fontFamily: FONT_MONO, fontWeight: 600 }}>
              <span className={miniLabel} style={miniLabelStyle}>Cards</span>{s.totalCards}
            </td>
            <td className={dataCell} style={{ fontFamily: FONT_MONO, fontWeight: 600, color: s.autographs === 0 ? "var(--brand-fog)" : "var(--brand-ink)" }}>
              <span className={miniLabel} style={miniLabelStyle}>Autos</span>{s.autographs === 0 ? "—" : s.autographs}
            </td>
            <td className={dataCell} style={{ fontFamily: FONT_MONO, fontWeight: 600 }}>
              <span className={miniLabel} style={miniLabelStyle}>Parallels</span>{s.parallels}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// ─── Athletes rail region (one instance) ────────────────────────────────────────
// One rail: sticky sidebar at 1180+, slide-up drawer below. Closed under 1180 it
// is visibility:hidden (out of the tab order and the a11y tree) yet still in the
// DOM. Scroll-lock + Escape apply only under 1180 and release on crossing 1180.
function AthletesRailRegion({ drawerOpen, onClose, entries, hasTeamData, setId, setSlug, currentAthleteId, athleteCount, subjectLabel = "Athletes", teamLabel = "Team", sport = "" }: {
  drawerOpen: boolean; onClose: () => void; entries: LeaderboardRow[]; hasTeamData: boolean;
  setId: number; setSlug: string; currentAthleteId: number; athleteCount: number; subjectLabel?: string; teamLabel?: string; sport?: string;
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
    <aside aria-label={`${subjectLabel} in Set`}
      className={[
        "fixed inset-0 z-[100] flex flex-col transition-transform duration-200 ease-out",
        drawerOpen
          ? "max-[1180px]:translate-y-0 max-[1180px]:visible"
          : "max-[1180px]:translate-y-full max-[1180px]:invisible",
        "min-[1180px]:sticky min-[1180px]:top-0 min-[1180px]:z-auto min-[1180px]:h-[calc(100vh-var(--header-h))]",
        "min-[1180px]:translate-y-0 min-[1180px]:visible min-[1180px]:overflow-y-auto",
        "min-[1180px]:border-r min-[1180px]:border-[color:var(--brand-line)]",
      ].join(" ")}
      style={{ background: "var(--brand-card)" }}>
      {/* Drawer header — under 1180 only */}
      <div className="flex items-center justify-between shrink-0 min-[1180px]:hidden" style={{ padding: "14px 16px", borderBottom: "1px solid var(--brand-line)" }}>
        <button onClick={onClose} aria-label="Close" className="p-1">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="var(--brand-ink)" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>
        <span style={{ fontFamily: FONT_DISPLAY, fontSize: 17, fontWeight: 600, letterSpacing: -0.3, color: "var(--brand-ink)" }}>
          {subjectLabel} in Set
        </span>
        <span style={{ fontFamily: FONT_MONO, fontSize: 16, color: "var(--brand-slate)" }}>{athleteCount}</span>
      </div>
      <div className="flex-1 min-h-0 overflow-y-auto min-[1180px]:overflow-visible">
        <AthletesRail entries={entries} hasTeamData={hasTeamData} setId={setId} setSlug={setSlug} currentAthleteId={currentAthleteId} subjectLabel={subjectLabel} teamLabel={teamLabel} sport={sport} />
      </div>
    </aside>
  );
}

// ─── Main Component ─────────────────────────────────────────────────────────────

export function AthleteDetailClient({
  athleteName, athleteId, athleteSlug, teams, hasRookie,
  nbaPlayerId, ufcImageUrl, mlbPlayerId, imageUrl,
  setName, setSlug, setId, sport, league,
  cardTypes, totalCards, autographs, autoParallels, numberedParallels, oneOfOnes,
  insertSets, otherSets, packOddsJson, boxConfigJson, epnCampaignId,
  packOddsSlotsByFormat, boxFormats, totalAutoCards, playerAutoCards, hasBreakCalc,
  entries, hasTeamData, subjectLabel: subjectLabelProp, subjectRole, teamLabel: teamLabelProp,
  liveBreaksEnabled = false, masterHref = null, masterName = null,
}: AthleteDetailClientProps) {
  const subjectLabel = subjectLabelProp ?? "Athletes";
  const teamLabel = teamLabelProp ?? "Team";
  const [tab, setTab] = useState<Tab>("Overview");
  const tablistRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Record exactly one "view" per actual page visit, regardless of entry path
  // (search selection, browse click, direct/deep link, or shared URL). The ref
  // guard survives React Strict Mode's double-invoked mount effect and any
  // re-render; it re-fires only if the athlete being viewed changes.
  const viewedRef = useRef<number | null>(null);
  useEffect(() => {
    if (viewedRef.current === athleteId) return;
    viewedRef.current = athleteId;
    trackEvent(athleteId, "view");
  }, [athleteId]);

  function handleAthleteTabChange(t: Tab) {
    setTab(t);
    snapTabContentBelowSticky(tablistRef.current, contentRef.current);
    trackGaEvent("athlete_tab_click", {
      athlete_slug: athleteSlug ?? "",
      tab_name: t,
    });
  }

  // Subset-grouped tab content shared by desktop + mobile (same component/styling
  // as the set page). Filters mirror the set page's card-type tabs.
  const baseSubsets = insertSets.filter((is) => is.insertSetName.toLowerCase().includes("base"));
  const insertSubsets = insertSets.filter((is) => {
    const l = is.insertSetName.toLowerCase();
    return !l.includes("base") && !is.isAutograph;
  });
  const autoSubsets = insertSets.filter((is) => is.isAutograph);
  const subsetTab = (list: InsertSetDetail[]) => (
    <AthleteSubsetTab
      insertSets={list}
      packOddsJson={packOddsJson}
      playerName={athleteName}
      setName={setName}
      setId={setId}
      athleteId={athleteId}
      epnCampaignId={epnCampaignId}
    />
  );

  const statItems = [
    { label: "Card Types", value: cardTypes },
    { label: "Total Cards", value: totalCards },
    { label: "Autographs", value: autographs },
    { label: "Auto Parallels", value: autoParallels },
    { label: "Numbered", value: numberedParallels },
    { label: "1/1s", value: oneOfOnes },
  ];

  const teamStr = teams.join(" · ");
  const eyebrow = [teams[0], league || sport].filter(Boolean).join(" · ");

  const headshotUrl = getNBAHeadshotUrl(nbaPlayerId) ?? getUFCHeadshotUrl(ufcImageUrl) ?? getMLBHeadshotUrl(mlbPlayerId) ?? (imageUrl || null);
  const initials = athleteName.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();

  // Content shown only at 1180+ today (master backlink, "featured in", league,
  // Team Details, live breaks) stays in the DOM once and is hidden under 1180 so
  // the phone view matches today. The back-link is the lone chrome exception: app
  // bar on phone, hero on desktop.
  return (
    <div style={{ background: "var(--brand-page)", minHeight: "calc(100vh - var(--header-h))" }}>
      <div className="grid min-[1180px]:grid-cols-[425px_1fr]" style={{ minHeight: "calc(100vh - var(--header-h))" }}>
        <AthletesRailRegion drawerOpen={drawerOpen} onClose={() => setDrawerOpen(false)}
          entries={entries} hasTeamData={hasTeamData} setId={setId} setSlug={setSlug}
          currentAthleteId={athleteId} athleteCount={entries.length} subjectLabel={subjectLabel} teamLabel={teamLabel} sport={sport} />

        {/* min-w-0 lets the single column shrink instead of forcing horizontal
            page scroll (the stat strip and calculator can be wider than the
            column). */}
        <div className="flex flex-col min-w-0 [--appbar-h:67px]">
          {/* Mobile app bar (chrome: drawer trigger + back-link). Height is pinned
              to --appbar-h, the same variable the sticky tab bar uses for its
              `top`, so the two bars meet exactly and cannot drift. */}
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
              Athletes
            </button>
            <Link href={`/sets/${setSlug || setId}`} className="truncate min-w-0 ml-2" style={{ fontSize: 16, color: "var(--brand-slate)", textDecoration: "none", fontFamily: FONT_DISPLAY }}>
              {setName} &rsaquo;
            </Link>
          </div>

          {/* Hero */}
          <div className="px-4 pt-[18px] pb-[14px] min-[1180px]:px-9 min-[1180px]:pt-[22px] min-[1180px]:pb-7" style={{ background: "var(--brand-card)", borderBottom: "1px solid var(--brand-line)" }}>
            {/* Desktop back-link (phone has it in the app bar) */}
            <Link href={`/sets/${setSlug || setId}`} className="hidden min-[1180px]:inline-block min-[1180px]:mb-4" style={{ fontSize: 16, color: "var(--brand-slate)", textDecoration: "none", fontFamily: FONT_DISPLAY }}>
              &lsaquo; {setName}
            </Link>
            <div className="flex items-start gap-4 min-[1180px]:grid min-[1180px]:items-center min-[1180px]:gap-8" style={{ gridTemplateColumns: "140px 1fr 300px" }}>
              {/* Photo */}
              <div className="flex items-center justify-center flex-shrink-0 w-24 h-24 min-[1180px]:w-[140px] min-[1180px]:h-[140px]" style={{ background: "var(--brand-empty)", borderRadius: 12, overflow: "hidden" }}>
                {headshotUrl ? (
                  <img src={headshotUrl} alt={athleteName} className="w-full h-full object-cover object-top" />
                ) : (
                  <div className="flex flex-col items-center justify-center" style={{ color: "var(--brand-fog)" }}>
                    <span className="text-[28px] min-[1180px]:text-[48px]" style={{ fontWeight: 600 }}>{initials}</span>
                    <span className="hidden min-[1180px]:block" style={{ fontFamily: FONT_MONO, fontSize: 9, fontWeight: 600, letterSpacing: 1.6, textTransform: "uppercase", marginTop: 4 }}>PHOTO</span>
                  </div>
                )}
              </div>
              {/* Identity */}
              <div className="flex-1 min-w-0 min-[1180px]:flex-none">
                <div className="text-[9px] tracking-[2px] min-[1180px]:text-[10px] min-[1180px]:tracking-[2.4px]" style={{ fontFamily: FONT_MONO, fontWeight: 600, color: "var(--brand-slate)", textTransform: "uppercase" }}>
                  {eyebrow}
                </div>
                <h1 className="text-[22px] leading-[1.05] tracking-[-0.6px] mt-1 mb-2 min-[1180px]:text-[38px] min-[1180px]:leading-[1.08] min-[1180px]:tracking-[-1px] min-[1180px]:mt-[6px] min-[1180px]:mb-3" style={{
                  fontFamily: "var(--brand-font-head)", fontSynthesisWeight: "none", fontWeight: 400, color: "var(--brand-ink)", textWrap: "balance",
                }}>{athleteName}</h1>
                <div className="flex flex-wrap items-center gap-1.5 min-[1180px]:gap-2">
                  <span className="px-[7px] py-[3px] min-[1180px]:px-[9px] min-[1180px]:py-1" style={{ fontSize: 16, fontWeight: 500, borderRadius: 4, border: "1px solid var(--brand-line)", color: "var(--brand-ink-soft)" }}>
                    {sport}
                  </span>
                  {league && (
                    <span className="hidden min-[1180px]:inline-block px-[9px] py-1" style={{ fontSize: 16, fontWeight: 500, borderRadius: 4, border: "1px solid var(--brand-line)", color: "var(--brand-ink-soft)" }}>
                      {league}
                    </span>
                  )}
                  {hasRookie && (
                    <span className="px-[7px] py-[3px] min-[1180px]:px-[9px] min-[1180px]:py-1" style={{ background: "var(--brand-accent)", color: "var(--brand-head)", fontSize: 16, fontWeight: 700, borderRadius: 4 }}>RC</span>
                  )}
                  <span className="hidden min-[1180px]:inline" style={{ fontSize: 16, color: "var(--brand-slate)" }}>
                    featured in {otherSets.length + 1} set{otherSets.length !== 0 ? "s" : ""}
                  </span>
                </div>
                {masterHref && (
                  <a href={masterHref} className="hidden min-[1180px]:inline-block" style={{ marginTop: 10, fontSize: 15, fontWeight: 600, color: "var(--brand-accent-deep)" }}>
                    View all {masterName ?? athleteName} cards across every set →
                  </a>
                )}
              </div>
              {/* Team Details panel — desktop hero only (hidden under 1180 to match today) */}
              {teams.length > 0 && (
                <div className="hidden min-[1180px]:block" style={{ border: "2px solid var(--brand-track)", padding: "14px 16px", alignSelf: "start" }}>
                  <h2 style={{ fontFamily: FONT_MONO, fontSize: 9, fontWeight: 600, letterSpacing: 1.6, color: "var(--brand-slate)", textTransform: "uppercase", marginBottom: 10 }}>
                    {teamLabel} Details
                  </h2>
                  {teams.map((t, i) => (
                    <div key={t} className="flex items-center justify-between" style={{
                      padding: "6px 0", borderBottom: i < teams.length - 1 ? "1px solid var(--brand-line)" : "none",
                    }}>
                      <span style={{ fontSize: 16, color: "var(--brand-slate)" }}>{t}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Stat strip — horizontal scroll under 1180, 6-col grid at 1180+ */}
          <div className="flex overflow-x-auto no-scrollbar min-[1180px]:grid min-[1180px]:grid-cols-6 min-[1180px]:overflow-visible" style={{
            borderBottom: "1px solid var(--brand-line)", background: "var(--brand-card)",
          }}>
            {statItems.map((item, i) => (
              <div key={item.label}
                className={[
                  "py-3 px-[10px] min-[1180px]:py-[18px] min-[1180px]:px-4",
                  "max-[1180px]:min-w-[16.67%] max-[1180px]:grow max-[1180px]:shrink-0 max-[1180px]:basis-auto",
                  i < statItems.length - 1 ? "border-r border-[color:var(--brand-line)]" : "",
                ].join(" ")}>
                <div className="text-[7px] tracking-[1px] min-[1180px]:text-[9px] min-[1180px]:tracking-[1.6px]" style={{ fontFamily: FONT_MONO, fontWeight: 600, color: "var(--brand-slate)", textTransform: "uppercase" }}>
                  {item.label}
                </div>
                <div className="text-[16px] min-[1180px]:text-[26px]" style={{ fontFamily: "var(--brand-font-head)", fontSynthesisWeight: "none", fontWeight: 400, color: "var(--brand-ink)", marginTop: 4 }}>
                  {item.value.toLocaleString()}
                </div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div ref={tablistRef} role="tablist" className="sticky z-[5] top-[var(--appbar-h)] px-4 overflow-x-auto no-scrollbar flex whitespace-nowrap max-[1180px]:overflow-y-hidden max-[1180px]:overscroll-x-contain min-[1180px]:z-10 min-[1180px]:top-0 min-[1180px]:px-9" style={{
            background: "var(--brand-page)", borderBottom: "1px solid var(--brand-line)",
          }}>
            {TABS.map((t) => (
              <button key={t} role="tab" aria-selected={tab === t} onClick={() => handleAthleteTabChange(t)}
                className={`shrink-0 px-3 py-4 transition-none border-b-0 min-[1180px]:py-[14px] min-[1180px]:px-5 min-[1180px]:border-b-2 min-[1180px]:-mb-px min-[1180px]:transition-all min-[1180px]:duration-150 ${tab === t ? "border-[color:var(--brand-accent)] shadow-[inset_0_-3px_0_var(--brand-accent)] min-[1180px]:shadow-none" : "border-transparent"}`}
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 16, fontWeight: tab === t ? 600 : 500,
                  color: tab === t ? "var(--brand-ink)" : "var(--brand-slate)",
                  background: "transparent", cursor: "pointer",
                }}>
                {t}
              </button>
            ))}
          </div>

          {/* Content */}
          <div ref={contentRef} className="p-4 min-[1180px]:px-9 min-[1180px]:pt-7 min-[1180px]:pb-[60px]">
            {tab === "Overview" && (
              <div className="space-y-6 min-[1180px]:space-y-8">
                {hasBreakCalc && (
                  <div className="px-4 py-[14px] min-[1180px]:px-5 min-[1180px]:py-[18px]">
                    <PackOddsCalculator
                      slotsByFormat={packOddsSlotsByFormat}
                      boxFormats={boxFormats}
                      totalAutoCards={totalAutoCards}
                      playerAutoCards={playerAutoCards}
                      setId={setId}
                      setName={setName}
                      setSlug={setSlug}
                    />
                  </div>
                )}
                {/* Live breaks — desktop today only; kept once, hidden under 1180 */}
                <div className="hidden min-[1180px]:block">
                  <LiveBreaksAthlete setSlug={setSlug} playerId={athleteId} enabled={liveBreaksEnabled} />
                </div>
                <InsertSetsAccordion insertSets={insertSets} setSlug={setSlug} setId={setId} />
              </div>
            )}
            {tab !== "Overview" && (
              // Card-type / Also-featured panels have no visible title: carry the
              // tab's label as a visually hidden <h2> so the subset <h3>s (and the
              // table beneath) do not skip a heading level.
              <h2 className="sr-only">{tab}</h2>
            )}
            {tab === "Card Types" && subsetTab(insertSets)}
            {tab === "Base Parallels" && subsetTab(baseSubsets)}
            {tab === "Inserts" && subsetTab(insertSubsets)}
            {tab === "Autographs" && subsetTab(autoSubsets)}
            {tab === "Also Featured In" && <AlsoFeaturedIn otherSets={otherSets} />}
          </div>
        </div>
      </div>
    </div>
  );
}
