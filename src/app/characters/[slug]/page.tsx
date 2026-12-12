import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { loadAthlete, loadAthletePage, buildAthleteMetadata, matchesSegment, resolveAliasRedirectHref } from "@/lib/athletes/seo";
import { formerSlugHref } from "@/lib/athletes/formerSlugs";
import { AthleteMasterPage } from "@/components/athletes/AthleteMasterPage";

const SEGMENT = "characters"; // page_kind = character

// Static on first request. On-demand revalidation (the migration revalidates
// each touched path) refreshes the page when the data changes; the 7-day timer
// is a safety net so a bad render can't persist indefinitely. No
// cookies/searchParams are read in the server render, so the page is fully cacheable.
export const revalidate = 604800; // 7 days
export const dynamicParams = true;
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const core = await loadAthlete(slug);
  if (!core || !matchesSegment(core, SEGMENT)) return {};
  const data = await loadAthletePage(core);
  return buildAthleteMetadata(core, data);
}

export default async function CharacterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const core = await loadAthlete(slug);
  if (!core || !matchesSegment(core, SEGMENT)) {
    const former = formerSlugHref(slug);
    if (former && former !== `/${SEGMENT}/${slug}`) permanentRedirect(former);
    const href = await resolveAliasRedirectHref(slug);
    if (href && href !== `/${SEGMENT}/${slug}`) permanentRedirect(href);
    notFound();
  }
  return <AthleteMasterPage core={core} />;
}
