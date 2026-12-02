"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import { getNBAHeadshotUrl } from "@/lib/nba-headshot";
import { getUFCHeadshotUrl } from "@/lib/ufc-headshot";
import { getMLBHeadshotUrl } from "@/lib/mlb-headshot";
import { snapTabContentBelowSticky } from "@/lib/mobileTabScroll";
import { getTeamLogo } from "@/lib/utils/teamLogo";
import { trackEvent } from "@/lib/trackEvent";
import { PackOddsCalculator, type PackOddsSlot, type BoxFormat } from "@/components/PackOddsCalculator";

// ─── Types ──────────────────────────────────────────────────────────────────────

const FONT_DISPLAY = "var(--cl-font-display), 'Inter Tight', sans-serif";
const FONT_MONO = "var(--cl-font-mono), 'JetBrains Mono', ui-monospace, monospace";

type Tab = "Athletes" | "Calculator";
type SortKey = "totalCards" | "autographs" | "inserts" | "numberedParallels" | "name";
type SortDir = "asc" | "desc";

const TABS: Tab[] = ["Athletes", "Calculator"];

interface TeamAthlete {
  id: number;
  name: string;
  slug: string | null;
  team: string;
  isRookie: boolean;
  totalCards: number;
  autographs: number;
  inserts: number;
  numberedParallels: number;
  nbaPlayerId: number | null;
  ufcImageUrl: string | null;
  mlbPlayerId: number | null;
  imageUrl: string | null;
}

interface TeamInSet {
  name: string;
  slug: string;
  athletes: number;
  totalCards: number;
}

interface LeaderboardEntry {
  id: number; name: string; slug: string | null; team: string | null;
  isRookie: boolean; totalCards: number; autographs: number; inserts: number;
  numberedParallels: number; nbaPlayerId: number | null; ufcImageUrl: string | null;
  mlbPlayerId: number | null; imageUrl: string | null;
}

export interface TeamDetailClientProps {
  setName: string;
  setSlug: string;
  setId: number;
  sport: string;
  league: string | null;
  teamName: string;
  teamSlug: string;
  athletes: TeamAthlete[];
  athleteCount: number;
  totalCards: number;
  numberedParallels: number;
  oneOfOnes: number;
  teamsInSet: TeamInSet[];
  leaderboardEntries?: LeaderboardEntry[];
  hasLeaderboardTeamData?: boolean;
  packOddsJson?: string | null;
  boxConfigJson?: string | null;
  packOddsSlotsByFormat?: Record<string, PackOddsSlot[]>;
  boxFormats?: BoxFormat[];
  totalAutoCards?: number;
  teamAutoCards?: number;
  hasBreakCalc?: boolean;
}

// ─── Helpers ────────────────────────────────────────────────────────────────────

function InitialsAvatar({ name, size = 30, bg = "var(--brand-empty)", color = "var(--brand-slate)", sizeVar }: {
  name: string; size?: number; bg?: string; color?: string; sizeVar?: string;
}) {
  const initials = name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();
  const dim = sizeVar ?? size;
  const font = sizeVar ? `calc(${sizeVar} * 0.35)` : size * 0.35;
  return (
    <div className="rounded-full flex items-center justify-center flex-shrink-0"
      style={{ width: dim, height: dim, background: bg, color, fontSize: font, fontWeight: 600 }}>
      {initials}
    </div>
  );
}

// `sizeVar` (a CSS length such as "var(--crest)") lets one instance size itself
// responsively from a custom property, instead of a fixed pixel number.
function TeamLogo({ teamName, sport, size = 24, sizeVar }: { teamName: string; sport: string; size?: number; sizeVar?: string }) {
  const src = getTeamLogo(teamName, sport);
  const [err, setErr] = useState(false);
  if (!src || err) return <InitialsAvatar name={teamName} size={size} sizeVar={sizeVar} />;
  return (
    <img src={src} alt={`${teamName} logo`} width={size} height={size}
      loading="lazy" decoding="async" className="flex-shrink-0"
      onError={() => setErr(true)}
      style={{ width: sizeVar ?? size, height: sizeVar ?? size, objectFit: "contain" }} />
  );
}

function PlayerAvatar({ name, nbaPlayerId, ufcImageUrl, mlbPlayerId, imageUrl, size = 30, sizeVar }: {
  name: string; nbaPlayerId: number | null; ufcImageUrl: string | null;
  mlbPlayerId: number | null; imageUrl?: string | null; size?: number; sizeVar?: string;
}) {
  const [err, setErr] = useState(false);
  const url = getNBAHeadshotUrl(nbaPlayerId) ?? getUFCHeadshotUrl(ufcImageUrl) ?? getMLBHeadshotUrl(mlbPlayerId) ?? (imageUrl || null);
  if (!url || err) return <InitialsAvatar name={name} size={size} sizeVar={sizeVar} />;
  return (
    <img src={url} alt={name} loading="lazy" onError={() => setErr(true)}
      className="rounded-full object-cover object-top flex-shrink-0"
      style={{ width: sizeVar ?? size, height: sizeVar ?? size }} />
  );
}

function TeamCrest({ name, size = 96 }: { name: string; size?: number }) {
  const initials = name.split(" ").map((n) => n[0]).slice(0, 3).join("").toUpperCase();
  return (
    <div className="flex items-center justify-center flex-shrink-0"
      style={{
        width: size, height: size, background: "var(--brand-ink)", borderRadius: 12,
        color: "var(--brand-card)", fontSize: size * 0.3, fontWeight: 700, letterSpacing: 1,
      }}>
      {initials}
    </div>
  );
}

// ─── Sortable Athletes Table (Desktop) ──────────────────────────────────────────

function AthletesTable({ athletes, setSlug, setId }: {
  athletes: TeamAthlete[]; setSlug: string; setId: number;
}) {
  const [sortKey, setSortKey] = useState<SortKey>("totalCards");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [position, setPosition] = useState("All Positions");
  const [rookiesOnly, setRookiesOnly] = useState(false);

  const positions = useMemo(() => {
    const posSet = new Set<string>();
    // We don't have position data in the current schema
    return ["All Positions"];
  }, []);

  const sorted = useMemo(() => {
    let list = [...athletes];
    if (rookiesOnly) list = list.filter((a) => a.isRookie);
    list.sort((a, b) => {
      if (sortKey === "name") {
        return sortDir === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
      }
      const diff = sortDir === "desc" ? b[sortKey] - a[sortKey] : a[sortKey] - b[sortKey];
      return diff !== 0 ? diff : a.name.localeCompare(b.name);
    });
    return list;
  }, [athletes, sortKey, sortDir, rookiesOnly]);

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir(key === "name" ? "asc" : "desc");
    }
  }

  const arrow = (key: SortKey) => sortKey === key ? (sortDir === "asc" ? " ▲" : " ▼") : "";

  const columns: { key: SortKey; label: string; align: "left" | "right"; width: string }[] = [
    { key: "name", label: "ATHLETE", align: "left", width: "2fr" },
    { key: "totalCards", label: "TOTAL CARDS", align: "right", width: "90px" },
    { key: "autographs", label: "AUTOGRAPHS", align: "right", width: "110px" },
    { key: "inserts", label: "INSERTS", align: "right", width: "90px" },
    { key: "numberedParallels", label: "NUMBERED PARALLELS", align: "right", width: "130px" },
  ];

  return (
    <div>
      {/* Filter row */}
      <div className="flex items-center justify-between" style={{ marginBottom: 16 }}>
        <h2 style={{ fontFamily: FONT_DISPLAY, fontSize: 16, fontWeight: 600, color: "var(--brand-ink)" }}>
          Athletes ({sorted.length})
        </h2>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-1.5" style={{ fontSize: 16, color: "var(--brand-ink-soft)" }}>
            <input type="checkbox" checked={rookiesOnly} onChange={() => setRookiesOnly((v) => !v)}
              style={{ accentColor: "var(--brand-ink)" }} />
            Rookies only
          </label>
        </div>
      </div>

      {/* Roster — one table, rendered once. At 1180+ it is the full sortable
          table (# column + clickable headers). Under 1180 each row reflows to a
          card: the header row and the # column are hidden with CSS and there is
          no column-sort UI, but the sort state is shared, so a sort chosen at
          desktop width persists across a resize. */}
      <table className="w-full" style={{ fontSize: 16, borderCollapse: "collapse" }}>
        <thead className="hidden min-[1180px]:table-header-group">
          <tr style={{ background: "var(--brand-page)" }}>
            <th style={{ width: 32, padding: "10px 0 10px 18px", textAlign: "left",
              fontFamily: FONT_MONO, fontSize: 9, fontWeight: 600, letterSpacing: 1.6,
              color: "var(--brand-slate)", borderBottom: "1px solid var(--brand-line)", textTransform: "uppercase" }}>#</th>
            {columns.map((col) => (
              <th key={col.key} onClick={() => toggleSort(col.key)}
                style={{
                  textAlign: col.align, padding: "10px 18px", cursor: "pointer",
                  fontFamily: FONT_MONO, fontSize: 9, fontWeight: 600, letterSpacing: 1.6,
                  color: sortKey === col.key ? "var(--brand-ink)" : "var(--brand-slate)",
                  borderBottom: "1px solid var(--brand-line)", textTransform: "uppercase",
                }}>
                {col.label}{arrow(col.key)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((a, idx) => (
            // Under 1180 the row reflows to a card: rank + athlete on line 1, the
            // four stats as a bordered box on line 2 (the box is formed by the stat
            // cells' shared background + outer borders — no wrapper, so the values
            // stay in the DOM once). At 1180+ this is the original table row.
            <tr key={a.id}
              style={{ borderBottom: "1px solid var(--brand-line)" }}
              className="max-[1180px]:grid max-[1180px]:grid-cols-4 max-[1180px]:items-center max-[1180px]:gap-y-2 max-[1180px]:mb-2 max-[1180px]:rounded-[10px] max-[1180px]:border max-[1180px]:border-[color:var(--brand-line)] max-[1180px]:bg-[var(--brand-card)] max-[1180px]:px-[14px] max-[1180px]:py-3">
              {/* Rank column — desktop only (mobile shows the rank inside the link) */}
              <td className="max-[1180px]:hidden min-[1180px]:table-cell" style={{ padding: "14px 0 14px 18px", fontFamily: FONT_MONO, fontSize: 16, color: "var(--brand-slate)" }}>
                {idx + 1}
              </td>
              {/* Athlete — spans all four columns on row 1 under 1180 */}
              <td className="max-[1180px]:col-span-4 min-[1180px]:table-cell min-[1180px]:py-[14px] min-[1180px]:px-[18px]">
                <Link href={`/sets/${setSlug || setId}/athlete/${a.slug || a.id}`}
                  className="flex items-center gap-2.5 [--rav:32px] min-[1180px]:[--rav:30px]" style={{ textDecoration: "none" }}>
                  <span className="hidden max-[1180px]:block max-[1180px]:w-5 max-[1180px]:shrink-0" style={{ fontFamily: FONT_MONO, fontSize: 16, color: "var(--brand-slate)" }}>{idx + 1}</span>
                  <PlayerAvatar name={a.name} nbaPlayerId={a.nbaPlayerId} ufcImageUrl={a.ufcImageUrl}
                    mlbPlayerId={a.mlbPlayerId} imageUrl={a.imageUrl} size={30} sizeVar="var(--rav)" />
                  <span style={{ fontWeight: 500, color: "var(--brand-ink)" }}>{a.name}</span>
                  {a.isRookie && (
                    <span style={{
                      background: "var(--brand-accent)", color: "var(--brand-head)",
                      fontSize: 9, fontWeight: 700, padding: "1px 5px", borderRadius: 2, letterSpacing: 0.5,
                    }}>RC</span>
                  )}
                </Link>
              </td>
              {/* Four stats — auto-flow into row 2 as a bordered box under 1180 */}
              {([["totalCards", "CARDS"], ["autographs", "AUTOS"], ["inserts", "INSERTS"], ["numberedParallels", "NUMBERED"]] as const).map(([key, label], si) => {
                const val = a[key as keyof TeamAthlete] as number;
                return (
                  <td key={key}
                    className={[
                      "min-[1180px]:table-cell min-[1180px]:text-right min-[1180px]:py-[14px] min-[1180px]:px-[18px]",
                      "max-[1180px]:py-2 max-[1180px]:text-center max-[1180px]:bg-[var(--brand-page)] max-[1180px]:border-y max-[1180px]:border-[color:var(--brand-line)]",
                      si === 0 ? "max-[1180px]:border-l max-[1180px]:rounded-l-lg" : "",
                      si === 3 ? "max-[1180px]:border-r max-[1180px]:rounded-r-lg" : "",
                    ].join(" ")}
                    style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 600, color: val === 0 ? "var(--brand-fog)" : "var(--brand-ink)" }}>
                    <span className="hidden max-[1180px]:block" style={{ fontSize: 8, fontWeight: 600, letterSpacing: 1.2, color: "var(--brand-slate)", textTransform: "uppercase" }}>{label}</span>
                    <span className="max-[1180px]:block max-[1180px]:mt-0.5">{val === 0 ? "—" : val.toLocaleString()}</span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Mobile Teams Drawer ────────────────────────────────────────────────────────

function TeamsDrawer({ open, onClose, teams, currentTeam, setSlug, setId }: {
  open: boolean; onClose: () => void; teams: TeamInSet[];
  currentTeam: string; setSlug: string; setId: number;
}) {
  useEffect(() => {
    if (!open) return;
    const mq = window.matchMedia("(max-width: 1179.98px)");
    const applyLock = () => { document.body.style.overflow = mq.matches ? "hidden" : ""; };
    function onKey(e: KeyboardEvent) { if (e.key === "Escape") onClose(); }
    applyLock();
    mq.addEventListener("change", applyLock);
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; mq.removeEventListener("change", applyLock); window.removeEventListener("keydown", onKey); };
  }, [open, onClose]);

  // Mobile-only drawer (hidden at 1180+). Closed, it is visibility:hidden — out of
  // the tab order and the a11y tree — yet still in the DOM.
  return (
    <div role="dialog" aria-modal="true" aria-label="Teams in Set"
      className={[
        "fixed inset-0 z-[100] flex flex-col transition-transform duration-200 ease-out min-[1180px]:hidden",
        open ? "translate-y-0 visible" : "translate-y-full invisible",
      ].join(" ")}
      style={{ background: "var(--brand-card)" }}>
      <div className="flex items-center justify-between shrink-0" style={{
        padding: "14px 16px", borderBottom: "1px solid var(--brand-line)",
      }}>
        <button onClick={onClose} aria-label="Close" className="p-1">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="var(--brand-ink)" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>
        <span style={{ fontFamily: FONT_DISPLAY, fontSize: 17, fontWeight: 600, letterSpacing: -0.3, color: "var(--brand-ink)" }}>
          Teams in Set
        </span>
        <span style={{ fontFamily: FONT_MONO, fontSize: 16, color: "var(--brand-slate)" }}>{teams.length}</span>
      </div>
      <div className="flex-1 min-h-0 overflow-y-auto">
        {teams.map((t) => (
          <Link key={t.name} href={`/sets/${setSlug || setId}/team/${t.slug}`} onClick={onClose}
            className="flex items-center gap-3 transition-colors"
            style={{
              padding: "12px 16px", borderBottom: "1px solid var(--brand-line)", textDecoration: "none",
              background: t.name === currentTeam ? "var(--brand-line)" : "transparent",
              borderLeft: t.name === currentTeam ? "2px solid var(--brand-ink)" : "2px solid transparent",
            }}>
            <TeamCrest name={t.name} size={36} />
            <div className="flex-1 min-w-0">
              <span style={{ fontSize: 16, fontWeight: 500, color: "var(--brand-ink)" }}>{t.name}</span>
            </div>
            <div className="text-right">
              <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 600, color: "var(--brand-ink)" }}>
                {t.totalCards.toLocaleString()}
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: "var(--brand-slate)" }}>
                {t.athletes} athletes
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

// ─── Main Component ─────────────────────────────────────────────────────────────

// ─── Set-Wide Leaderboard (matches AthletesRail from SetDetailClient) ────────

type LBSortKey = "totalCards" | "autographs" | "inserts" | "numberedParallels";
const LB_CHIPS: { key: LBSortKey; label: string }[] = [
  { key: "totalCards", label: "Total Cards" },
  { key: "autographs", label: "Autographs" },
  { key: "inserts", label: "Inserts" },
  { key: "numberedParallels", label: "Numbered" },
];

function SetWideLeaderboard({ entries, hasTeamData, setId, setSlug, sport = "" }: {
  entries: LeaderboardEntry[]; hasTeamData: boolean; setId: number; setSlug: string; sport?: string;
}) {
  const [sortKey, setSortKey] = useState<LBSortKey>("totalCards");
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
          {([["athletes", `Athletes (${entries.length})`], ["teams", `Teams (${teamCount})`]] as const).map(([mode, label]) => (
            <button key={mode} onClick={() => { setViewMode(mode); setShowAll(false); }}
              style={{
                padding: "12px 16px", fontFamily: FONT_DISPLAY, fontSize: 16,
                fontWeight: viewMode === mode ? 600 : 500,
                color: viewMode === mode ? "var(--brand-ink)" : "var(--brand-slate)",
                borderBottom: viewMode === mode ? "2px solid var(--brand-ink)" : "2px solid transparent",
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
            placeholder={viewMode === "teams" ? "Search teams…" : "Search athletes…"}
            autoComplete="off" spellCheck={false} className="w-full outline-none"
            style={{ background: "var(--brand-track)", borderRadius: 8, padding: "7px 10px 7px 30px", fontSize: 16, border: "none", color: "var(--brand-ink)" }} />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {LB_CHIPS.map((chip) => (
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
      <div className="shrink-0 flex justify-between items-center"
        style={{ padding: "6px 18px", borderBottom: "1px solid var(--brand-line)", fontFamily: FONT_MONO, fontSize: 9, fontWeight: 600, letterSpacing: 1.6, color: "var(--brand-slate)", textTransform: "uppercase" }}>
        <span>{viewMode === "teams" ? "TEAM" : "ATHLETE"}</span>
        <span>{LB_CHIPS.find((c) => c.key === sortKey)?.label}</span>
      </div>
      <div className="flex-1 overflow-y-auto">
        {viewMode === "athletes" ? (
          visible.length === 0 ? <p className="text-center py-8" style={{ fontSize: 16, color: "var(--brand-slate)", fontStyle: "italic" }}>No athletes match.</p> : (
            <>
              {visible.map((entry, idx) => (
                <Link key={entry.id} href={`/sets/${setSlug || setId}/athlete/${entry.slug || entry.id}`}
                  // Search selection → "search" only when a query is active; the
                  // page visit itself is counted as a "view" on mount.
                  onClick={() => { if (query.trim()) trackEvent(entry.id, "search"); }}
                  className="flex items-center gap-2 transition-colors"
                  style={{ padding: "9px 18px", borderBottom: "1px solid var(--brand-line)", textDecoration: "none" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--brand-track)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 16, color: "var(--brand-slate)", width: 18, textAlign: "right", flexShrink: 0 }}>{idx + 1}</span>
                  <PlayerAvatar name={entry.name} nbaPlayerId={entry.nbaPlayerId} ufcImageUrl={entry.ufcImageUrl} mlbPlayerId={entry.mlbPlayerId} imageUrl={entry.imageUrl} size={30} />
                  <div className="flex-1 min-w-0">
                    <span className="truncate block" style={{ fontSize: 16, fontWeight: 500, color: "var(--brand-ink)" }}>{entry.name}</span>
                    {hasTeamData && entry.team && <p className="truncate" style={{ fontSize: 16, color: "var(--brand-slate)", marginTop: 1 }}>{entry.team}</p>}
                  </div>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 600, color: "var(--brand-ink)", flexShrink: 0 }}>{entry[sortKey].toLocaleString()}</span>
                </Link>
              ))}
              {!showAll && filtered.length > 50 && <button onClick={() => setShowAll(true)} className="w-full py-3" style={{ fontSize: 16, fontWeight: 600, color: "var(--brand-ink)" }}>Show all {filtered.length} athletes</button>}
            </>
          )
        ) : (
          teamRows.length === 0 ? <p className="text-center py-8" style={{ fontSize: 16, color: "var(--brand-slate)", fontStyle: "italic" }}>No teams match.</p> : (
            <>
              {(showAll ? teamRows : teamRows.slice(0, 50)).map((tr, idx) => (
                <Link key={tr.team} href={`/sets/${setSlug || setId}/team/${tr.team.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`}
                  className="flex items-center gap-2 transition-colors"
                  style={{ padding: "9px 18px", borderBottom: "1px solid var(--brand-line)", textDecoration: "none" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--brand-track)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 16, color: "var(--brand-slate)", width: 18, textAlign: "right", flexShrink: 0 }}>{idx + 1}</span>
                  <TeamLogo teamName={tr.team} sport={sport} size={30} />
                  <div className="flex-1 min-w-0">
                    <span className="truncate block" style={{ fontSize: 16, fontWeight: 500, color: "var(--brand-ink)" }}>{tr.team}</span>
                    <p className="truncate" style={{ fontSize: 16, color: "var(--brand-slate)", marginTop: 1 }}>{tr.athleteCount} {tr.athleteCount === 1 ? "Athlete" : "Athletes"}</p>
                  </div>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 600, color: "var(--brand-ink)", flexShrink: 0 }}>{tr[sortKey].toLocaleString()}</span>
                </Link>
              ))}
            </>
          )
        )}
      </div>
    </div>
  );
}

export function TeamDetailClient({
  setName, setSlug, setId, sport, league, teamName, teamSlug,
  athletes, athleteCount, totalCards, numberedParallels, oneOfOnes, teamsInSet,
  leaderboardEntries = [], hasLeaderboardTeamData = false,
  packOddsJson, boxConfigJson,
  packOddsSlotsByFormat = {}, boxFormats = [], totalAutoCards = 0, teamAutoCards = 0, hasBreakCalc = false,
}: TeamDetailClientProps) {
  const [tab, setTab] = useState<Tab>("Athletes");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const tablistRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  function handleTeamTabChange(t: Tab) {
    setTab(t);
    snapTabContentBelowSticky(tablistRef.current, contentRef.current);
  }

  const statItems = [
    { label: "Athletes", value: athleteCount },
    { label: "Total Cards", value: totalCards },
    { label: "Numbered Parallels", value: numberedParallels },
    { label: "1/1s", value: oneOfOnes },
  ];

  const rosterSummary = [
    { l: "Athletes", v: athleteCount.toString() },
    { l: "Total Cards", v: totalCards.toLocaleString() },
    { l: "Rookies", v: athletes.filter((a) => a.isRookie).length.toString() },
    { l: "Autographs", v: athletes.reduce((s, a) => s + a.autographs, 0).toString() },
  ];
  return (
    <div style={{ background: "var(--brand-page)", minHeight: "100vh" }}>
      {/* One responsive tree. The desktop sidebar (set-wide athlete leaderboard)
          and the phone drawer (teams list) are different widgets, so they stay as
          the approved sidebar-vs-drawer chrome exception; everything with content —
          hero, stat strip, tabs, roster — is rendered once. */}
      <div className="grid min-[1180px]:grid-cols-[425px_1fr]" style={{ minHeight: "100vh" }}>
        {/* Left sidebar — desktop only (display:none under 1180 keeps it out of
            the tab order while still in the server HTML) */}
        <aside className="hidden min-[1180px]:block min-[1180px]:sticky min-[1180px]:top-0 min-[1180px]:h-screen min-[1180px]:overflow-y-auto min-[1180px]:border-r min-[1180px]:border-[color:var(--brand-line)]" style={{ background: "var(--brand-card)" }}>
          <SetWideLeaderboard entries={leaderboardEntries} hasTeamData={hasLeaderboardTeamData} setId={setId} setSlug={setSlug} sport={sport} />
        </aside>

        <div className="flex flex-col min-w-0 [--appbar-h:67px]">
          {/* Mobile app bar (chrome: teams drawer trigger + back-link). Height is
              pinned to --appbar-h, the same variable the sticky tab bar uses for
              its `top`, so the two bars meet exactly and cannot drift. */}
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
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25a2.25 2.25 0 0 1-2.25-2.25v-2.25Z" />
              </svg>
              Teams
            </button>
            <Link href={`/sets/${setSlug || setId}`} className="truncate min-w-0 ml-2" style={{ fontSize: 16, color: "var(--brand-slate)", textDecoration: "none", fontFamily: FONT_DISPLAY }}>
              {setName} &rsaquo;
            </Link>
          </div>

          {/* Hero */}
          <div className="px-4 pt-[18px] pb-[14px] min-[1180px]:px-9 min-[1180px]:pt-[22px] min-[1180px]:pb-7" style={{ background: "var(--brand-card)", borderBottom: "1px solid var(--brand-line)" }}>
            {/* Desktop breadcrumb (phone has it in the app bar) */}
            <Link href={`/sets/${setSlug || setId}`} className="hidden min-[1180px]:inline-block min-[1180px]:mb-4" style={{ fontSize: 16, color: "var(--brand-slate)", textDecoration: "none", fontFamily: FONT_DISPLAY }}>
              &lsaquo; {setName}
            </Link>
            <div className="flex items-start gap-4 [--crest:72px] min-[1180px]:grid min-[1180px]:items-center min-[1180px]:gap-8 min-[1180px]:[--crest:96px]" style={{ gridTemplateColumns: "96px 1fr 280px" }}>
              <TeamLogo teamName={teamName} sport={sport} size={96} sizeVar="var(--crest)" />
              <div className="flex-1 min-w-0 min-[1180px]:flex-none">
                <div className="text-[9px] tracking-[2px] min-[1180px]:text-[10px] min-[1180px]:tracking-[2.4px]" style={{ fontFamily: FONT_MONO, fontWeight: 600, color: "var(--brand-slate)", textTransform: "uppercase" }}>
                  {league ?? sport}
                </div>
                <h1 className="text-[22px] leading-[1.05] tracking-[-0.6px] mt-1 mb-2 min-[1180px]:text-[38px] min-[1180px]:leading-[1.08] min-[1180px]:tracking-[-1px] min-[1180px]:mt-[6px] min-[1180px]:mb-3" style={{
                  fontFamily: "var(--brand-font-head)", fontSynthesisWeight: "none", fontWeight: 400, color: "var(--brand-ink)", textWrap: "balance",
                }}>{teamName}</h1>
                <div className="flex flex-wrap items-center gap-1.5 min-[1180px]:gap-2">
                  <span className="px-[7px] py-[3px] min-[1180px]:px-[9px] min-[1180px]:py-1" style={{ fontSize: 16, fontWeight: 500, borderRadius: 4, border: "1px solid var(--brand-line)", color: "var(--brand-ink-soft)" }}>
                    {sport}
                  </span>
                  {league && (
                    <span className="px-[7px] py-[3px] min-[1180px]:px-[9px] min-[1180px]:py-1" style={{ fontSize: 16, fontWeight: 500, borderRadius: 4, border: "1px solid var(--brand-line)", color: "var(--brand-ink-soft)" }}>
                      {league}
                    </span>
                  )}
                </div>
              </div>
              {/* Roster Summary — desktop hero only (hidden under 1180 to match today) */}
              <div className="hidden min-[1180px]:block" style={{ border: "2px solid var(--brand-track)", padding: "14px 16px" }}>
                <div style={{ fontFamily: FONT_MONO, fontSize: 9, fontWeight: 600, letterSpacing: 1.6, color: "var(--brand-slate)", textTransform: "uppercase", marginBottom: 10 }}>
                  Roster Summary
                </div>
                {rosterSummary.map((r, i, arr) => (
                  <div key={r.l} className="flex items-center justify-between" style={{
                    padding: "6px 0", borderBottom: i < arr.length - 1 ? "1px solid var(--brand-line)" : "none",
                  }}>
                    <span style={{ fontSize: 16, color: "var(--brand-slate)" }}>{r.l}</span>
                    <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 600, color: "var(--brand-ink)" }}>{r.v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stat strip — 4-col grid; responsive padding + font */}
          <div className="grid grid-cols-4" style={{ borderBottom: "1px solid var(--brand-line)", background: "var(--brand-card)" }}>
            {statItems.map((item, i) => (
              <div key={item.label} className={[
                "py-3 px-[10px] min-[1180px]:py-[18px] min-[1180px]:px-[22px]",
                i < statItems.length - 1 ? "border-r border-[color:var(--brand-line)]" : "",
              ].join(" ")}>
                <div className="text-[8px] tracking-[1.2px] min-[1180px]:text-[9px] min-[1180px]:tracking-[1.6px]" style={{ fontFamily: FONT_MONO, fontWeight: 600, color: "var(--brand-slate)", textTransform: "uppercase" }}>
                  {item.label}
                </div>
                <div className="text-[18px] min-[1180px]:text-[26px]" style={{ fontFamily: "var(--brand-font-head)", fontSynthesisWeight: "none", fontWeight: 400, color: "var(--brand-ink)", marginTop: 4 }}>
                  {item.value.toLocaleString()}
                </div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div ref={tablistRef} role="tablist" className="flex whitespace-nowrap overflow-x-auto no-scrollbar px-4 max-[1180px]:sticky max-[1180px]:z-[5] max-[1180px]:top-[var(--appbar-h)] max-[1180px]:overflow-y-hidden max-[1180px]:overscroll-x-contain min-[1180px]:px-9 min-[1180px]:overflow-x-visible" style={{
            background: "var(--brand-page)", borderBottom: "1px solid var(--brand-line)",
          }}>
            {TABS.map((t) => (
              <button key={t} role="tab" aria-selected={tab === t} onClick={() => handleTeamTabChange(t)}
                className={`shrink-0 px-3 py-4 transition-none border-b-0 min-[1180px]:py-[14px] min-[1180px]:px-5 min-[1180px]:border-b-2 min-[1180px]:-mb-px min-[1180px]:transition-all min-[1180px]:duration-150 ${tab === t ? "border-[color:var(--brand-ink)] shadow-[inset_0_-3px_0_var(--brand-ink)] min-[1180px]:shadow-none" : "border-transparent"}`}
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
            {tab === "Athletes" && (
              <AthletesTable athletes={athletes} setSlug={setSlug} setId={setId} />
            )}
            {tab === "Calculator" && (
              <>
                <h2 className="sr-only">Calculator</h2>
                {/* Desktop: the real calculator (or its fallback). Phone keeps today's
                    placeholder. Both are in the DOM; each shows at its width. */}
                <div className="hidden min-[1180px]:block">
                  {hasBreakCalc ? (
                    <PackOddsCalculator
                      slotsByFormat={packOddsSlotsByFormat}
                      boxFormats={boxFormats}
                      totalAutoCards={totalAutoCards}
                      playerAutoCards={teamAutoCards}
                      setId={setId}
                      setName={setName}
                      setSlug={setSlug}
                    />
                  ) : (
                    <div style={{ padding: "40px 20px", textAlign: "center", fontSize: 16, color: "var(--brand-slate)" }}>
                      <p style={{ fontStyle: "italic" }}>Pack odds not yet available for this set.</p>
                      <p style={{ fontSize: 14, marginTop: 8 }}>Once pack odds are published, the Break Hit Calculator will appear here.</p>
                    </div>
                  )}
                </div>
                <div className="min-[1180px]:hidden" style={{ padding: "40px 20px", textAlign: "center", fontSize: 16, fontStyle: "italic", color: "var(--brand-slate)" }}>
                  Break Hit Calculator coming soon.
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Teams drawer — phone only, rendered once */}
      <TeamsDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)}
        teams={teamsInSet} currentTeam={teamName} setSlug={setSlug} setId={setId} />
    </div>
  );
}
