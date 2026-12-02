import type { Metadata } from "next";
import { listChecklistPage } from "@/lib/queries/listChecklistPage";
import { ChecklistSearch } from "./ChecklistSearch";

export const revalidate = 86400; // 24h; / and /checklists also revalidated on demand by the migration

export const metadata: Metadata = {
  alternates: { canonical: "/checklists" },
  title: "Card Checklists",
  description:
    "Browse complete trading card checklists across Topps, Panini, Bowman and more — every set's cards, parallels, pack odds and box configs.",
};

export default async function ChecklistsPage() {
  const { sets, recentlyAdded, allSports } = await listChecklistPage();

  return (
    <div
      className="flex-1"
      style={{ background: "var(--cl-bg-page)" }}
    >
      <div
        className="page-container"
        style={{ paddingTop: 40, paddingBottom: 80 }}
      >
        {/* Breadcrumb */}
        <a
          href="/"
          style={{
            fontSize: 13,
            color: "var(--cl-text-tertiary)",
            textDecoration: "none",
            fontFamily: "var(--cl-font-display)",
          }}
        >
          &lsaquo; Home
        </a>

        {/* Title */}
        <h1 className="page-title" style={{ margin: "12px 0 0" }}>
          Checklists
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontSize: 14,
            color: "var(--cl-text-tertiary)",
            margin: "6px 0 0",
          }}
        >
          Browse all sports card sets in the app
        </p>

        <ChecklistSearch sets={sets} recentlyAdded={recentlyAdded} allSports={allSports} />
      </div>
    </div>
  );
}
