import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { articles, getArticleById, getAdjacentArticles } from "@/lib/articles";
import type { ArticleSection } from "@/lib/articles";
import { PageShell } from "@/components/PageShell";
import { db } from "@/lib/db";
import { rawQuery } from "@/lib/db";
import { SITE_URL } from "@/lib/setSeo";
import { sets, insertSets, players, playerAppearances } from "@/lib/schema";
import { eq, sql, count } from "drizzle-orm";
import { SetInfoCard } from "@/components/articles/SetInfoCard";
import { CalloutBlock } from "@/components/articles/CalloutBlock";
import { ChaseTable } from "@/components/articles/ChaseTable";
import { ParallelGrid } from "@/components/articles/ParallelGrid";
import { ArticleCarousel } from "@/components/articles/ArticleCarousel";
import { ArticleLeaderboard } from "@/components/articles/ArticleLeaderboard";

export async function generateStaticParams() {
  return articles.map((a) => ({ id: a.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const article = getArticleById(id);
  if (!article) return {};
  const canonical = `${SITE_URL}/articles/${article.id}`;
  // metaDescription wins; cap at 160 as a safety net (trim on a word boundary).
  const rawDesc = article.metaDescription ?? article.description ?? article.tldr;
  const description =
    rawDesc.length > 160 ? rawDesc.slice(0, 160).replace(/\s+\S*$/, "") : rawDesc;
  const heroAbs = article.heroImage.startsWith("http")
    ? article.heroImage
    : `${SITE_URL}${article.heroImage}`;
  const heroAlt = article.heroAlt ?? article.title;
  const modified = article.updatedAt ?? article.publishedAt;
  return {
    // Absolute so the root title.template leaves this title byte-identical.
    title: { absolute: `${article.title} | Checklist²` },
    description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      title: article.title,
      description,
      url: canonical,
      publishedTime: article.publishedAt,
      modifiedTime: modified,
      authors: ["Checklist²"],
      tags: article.tags,
      images: [{ url: heroAbs, alt: heroAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description,
      images: [heroAbs],
    },
  };
}

function formatDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function isYouTube(url: string): string | null {
  const m =
    url.match(/youtube\.com\/watch\?v=([^&]+)/) ??
    url.match(/youtu\.be\/([^?]+)/) ??
    url.match(/youtube\.com\/embed\/([^?]+)/);
  return m ? m[1] : null;
}

// ── Fetch helpers for rich blocks ────────────────────────────────────────────

async function fetchSetInfo(setId: number) {
  const setRow = await db.query.sets.findFirst({
    where: (t, { eq }) => eq(t.id, setId),
  });
  if (!setRow) return null;

  const [cardCountResult] = await db
    .select({ count: sql<number>`cast(count(*) as integer)` })
    .from(playerAppearances)
    .innerJoin(players, eq(players.id, playerAppearances.playerId))
    .where(eq(players.setId, setId));

  const [insertSetCountResult] = await db
    .select({ count: sql<number>`cast(count(*) as integer)` })
    .from(insertSets)
    .where(eq(insertSets.setId, setId));

  const [athleteCountResult] = await db
    .select({ count: sql<number>`cast(count(*) as integer)` })
    .from(players)
    .where(eq(players.setId, setId));

  const boxConfig = setRow.boxConfig ? JSON.parse(setRow.boxConfig) : {};
  const boxTypeCount = Object.keys(boxConfig).length;

  return {
    name: setRow.name,
    sport: setRow.sport,
    league: setRow.league,
    season: setRow.season,
    tier: setRow.tier,
    sampleImageUrl: setRow.sampleImageUrl,
    cardCount: cardCountResult.count,
    insertSetCount: insertSetCountResult.count,
    athleteCount: athleteCountResult.count,
    boxTypeCount,
  };
}

async function fetchLeaderboard(setId: number) {
  const rows = await rawQuery.all<{
    name: string;
    team: string | null;
    isRookie: number;
    totalCards: number;
    autographs: number;
  }>(
    `SELECT
      p.name,
      MAX(pa.team) AS team,
      CAST(MAX(CASE WHEN pa.is_rookie = 1 THEN 1 ELSE 0 END) AS INTEGER) AS isRookie,
      p.unique_cards AS totalCards,
      COUNT(DISTINCT CASE
        WHEN lower(i.name) LIKE '%auto%'
          OR lower(i.name) LIKE '%signature%'
          OR lower(i.name) LIKE '%autograph%'
        THEN pa.insert_set_id END) AS autographs
    FROM players p
    LEFT JOIN player_appearances pa ON pa.player_id = p.id
    LEFT JOIN insert_sets i ON i.id = pa.insert_set_id
    WHERE p.set_id = ?
    GROUP BY p.id
    ORDER BY p.unique_cards DESC`,
    setId
  );

  return rows.map((r) => ({
    name: r.name,
    team: r.team,
    isRookie: !!r.isRookie,
    totalCards: r.totalCards,
    autographs: r.autographs,
  }));
}

// ── Collect all setIds that need data fetching ───────────────────────────────

async function prefetchArticleData(content: ArticleSection[]) {
  const setInfoMap = new Map<number, Awaited<ReturnType<typeof fetchSetInfo>>>();
  const leaderboardMap = new Map<number, Awaited<ReturnType<typeof fetchLeaderboard>>>();

  for (const block of content) {
    if (block.type === "set-info" && block.setId && !setInfoMap.has(block.setId)) {
      setInfoMap.set(block.setId, await fetchSetInfo(block.setId));
    }
    if (block.type === "leaderboard" && block.setId && !leaderboardMap.has(block.setId)) {
      leaderboardMap.set(block.setId, await fetchLeaderboard(block.setId));
    }
  }

  return { setInfoMap, leaderboardMap };
}

// ── Block renderer ───────────────────────────────────────────────────────────

function ArticleContent({
  section,
  setInfoMap,
  leaderboardMap,
}: {
  section: ArticleSection;
  setInfoMap: Map<number, Awaited<ReturnType<typeof fetchSetInfo>>>;
  leaderboardMap: Map<number, Awaited<ReturnType<typeof fetchLeaderboard>>>;
}) {
  switch (section.type) {
    case "h2":
      return (
        <h2 className="text-xl font-bold text-white tracking-tight mt-10 mb-4">
          {section.text}
        </h2>
      );
    case "h3":
      return (
        <h3 className="text-lg font-semibold text-white mt-8 mb-3">
          {section.text}
        </h3>
      );
    case "h4":
      return (
        <h4 className="text-base font-semibold text-white mt-6 mb-2">
          {section.text}
        </h4>
      );
    case "p":
      if (section.html) {
        return (
          <p
            className="text-sm text-zinc-400 leading-relaxed mb-4 [&_a]:text-amber-400 [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-amber-300 [&_a]:transition-colors"
            dangerouslySetInnerHTML={{ __html: section.text ?? "" }}
          />
        );
      }
      return (
        <p className="text-sm text-zinc-400 leading-relaxed mb-4">
          {section.text}
        </p>
      );
    case "ul":
      return (
        <ul className="space-y-2 mb-4">
          {section.items?.map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-zinc-400 leading-relaxed">
              <span className="shrink-0 text-zinc-600 mt-0.5">&bull;</span>
              {item}
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="space-y-2 mb-4">
          {section.items?.map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-zinc-400 leading-relaxed">
              <span className="shrink-0 text-zinc-500 font-medium tabular-nums mt-0.5 w-5 text-right">
                {i + 1}.
              </span>
              {item}
            </li>
          ))}
        </ol>
      );
    case "image":
      return (
        <figure className="mb-6">
          <img
            src={section.src}
            alt={section.alt ?? ""}
            className="w-full rounded-lg border border-zinc-800"
          />
          {section.caption && (
            <figcaption className="text-xs text-zinc-600 mt-2 text-center">
              {section.caption}
            </figcaption>
          )}
        </figure>
      );
    case "link":
      return (
        <p className="text-sm mb-4">
          <a
            href={section.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-400 hover:text-amber-300 underline underline-offset-2 transition-colors inline-flex items-center gap-1"
          >
            {section.text}
            <svg className="w-3 h-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
            </svg>
          </a>
        </p>
      );
    case "table":
      return (
        <div className="rounded-xl border border-zinc-800 overflow-hidden mb-6">
          <table className="w-full">
            {section.headers && (
              <thead>
                <tr className="border-b border-zinc-800 bg-zinc-900/60">
                  {section.headers.map((h, i) => (
                    <th
                      key={i}
                      className="text-left text-xs font-semibold text-zinc-500 uppercase tracking-wider px-4 py-2.5"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody className="divide-y divide-zinc-800/60">
              {section.rows?.map((row, i) => (
                <tr key={i} className="bg-zinc-900 hover:bg-zinc-800/40 transition-colors">
                  {row.map((cell, j) => (
                    <td key={j} className="px-4 py-2.5 text-sm text-zinc-400">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "video": {
      // Prefer the explicit { provider: "youtube", id } shape; fall back to a
      // src URL (watch / youtu.be / embed) for older blocks.
      const ytId =
        section.provider === "youtube" && section.id
          ? section.id
          : section.src
          ? isYouTube(section.src)
          : null;
      if (ytId) {
        return (
          <div className="aspect-video rounded-lg overflow-hidden border border-zinc-800 mb-6">
            <iframe
              src={`https://www.youtube.com/embed/${ytId}`}
              title={section.title ?? section.alt ?? "Video"}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="w-full h-full"
            />
          </div>
        );
      }
      return (
        <div className="aspect-video rounded-lg overflow-hidden border border-zinc-800 mb-6">
          <video src={section.src} controls className="w-full h-full" />
        </div>
      );
    }
    // ── Rich block types ───────────────────────────────────────────────────
    case "set-info": {
      const data = section.setId ? setInfoMap.get(section.setId) : null;
      if (!data) return null;
      return <SetInfoCard data={data} />;
    }
    case "callout":
      return (
        <CalloutBlock
          variant={section.variant ?? "info"}
          label={section.label ?? ""}
          text={section.text ?? ""}
        />
      );
    case "chase-table":
      return <ChaseTable cards={section.cards ?? []} />;
    case "parallel-grid":
      return <ParallelGrid parallels={section.parallels ?? []} />;
    case "carousel":
      return <ArticleCarousel slides={section.slides ?? []} />;
    case "leaderboard": {
      const athletes = section.setId ? leaderboardMap.get(section.setId) : null;
      if (!athletes) return null;
      return (
        <ArticleLeaderboard
          athletes={athletes}
          defaultFilter={section.defaultFilter ?? "all"}
        />
      );
    }
    default:
      return null;
  }
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const article = getArticleById(id);
  if (!article) notFound();

  const { prev, next } = getAdjacentArticles(id);
  const { setInfoMap, leaderboardMap } = await prefetchArticleData(article.content);

  // ── SEO/AEO structured data: Article + BreadcrumbList + FAQPage in one @graph ──
  const canonical = `${SITE_URL}/articles/${article.id}`;
  const heroAbs = article.heroImage.startsWith("http")
    ? article.heroImage
    : `${SITE_URL}${article.heroImage}`;
  const modified = article.updatedAt ?? article.publishedAt;

  let about: { name: string; url: string } | null = null;
  if (article.setId) {
    const setRow = await rawQuery.get<{ name: string; slug: string | null }>(
      `SELECT name, slug FROM sets WHERE id = ?`,
      article.setId
    );
    if (setRow) {
      about = { name: setRow.name, url: `${SITE_URL}/sets/${setRow.slug ?? article.setId}` };
    }
  }

  const org = {
    "@type": "Organization",
    name: "Checklist²",
    url: SITE_URL,
    logo: `${SITE_URL}/checklist2-light.svg`,
  };
  const articleLd = {
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription ?? article.description ?? article.tldr,
    image: heroAbs,
    datePublished: article.publishedAt,
    dateModified: modified,
    author: org,
    publisher: org,
    mainEntityOfPage: canonical,
    keywords: article.tags.join(", "),
    ...(about ? { about: { "@type": "Thing", name: about.name, url: about.url } } : {}),
  };
  const breadcrumbLd = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Articles", item: `${SITE_URL}/articles` },
      { "@type": "ListItem", position: 3, name: article.title, item: canonical },
    ],
  };
  const faqLd =
    article.faq && article.faq.length >= 2
      ? {
          "@type": "FAQPage",
          mainEntity: article.faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }
      : null;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [articleLd, breadcrumbLd, ...(faqLd ? [faqLd] : [])],
  };
  const toJsonLd = (obj: unknown) => JSON.stringify(obj).replace(/</g, "\\u003c");

  return (
    <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: toJsonLd(jsonLd) }}
    />
    <PageShell
      breadcrumb={{ label: "Articles", href: "/articles" }}
      title={article.title}
      description={formatDate(article.publishedAt)}
    >
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 -mt-4">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400 border border-zinc-700"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Hero image */}
        {article.heroImage && !article.heroImage.includes("placeholder") ? (
          <div className="rounded-xl overflow-hidden border border-zinc-800">
            <img
              src={article.heroImage}
              alt={article.title}
              className="w-full aspect-[16/9] object-cover"
            />
          </div>
        ) : (
          <div className="rounded-xl overflow-hidden border border-zinc-800 bg-zinc-800 aspect-[16/9] flex items-center justify-center">
            <svg
              className="w-16 h-16 text-zinc-700"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5M6 7.5h3v3H6v-3z"
              />
            </svg>
          </div>
        )}

        {/* TL;DR */}
        <div className="rounded-xl border border-amber-700/30 bg-amber-950/20 px-6 py-5">
          <p className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-2">
            TL;DR
          </p>
          <p className="text-sm text-zinc-300 leading-relaxed">{article.tldr}</p>
        </div>

        {/* Article body */}
        <div>
          {article.content.map((section, i) => (
            <ArticleContent
              key={i}
              section={section}
              setInfoMap={setInfoMap}
              leaderboardMap={leaderboardMap}
            />
          ))}
        </div>

        {/* FAQ (visible; mirrors the FAQPage JSON-LD 1:1) */}
        {article.faq && article.faq.length > 0 && (
          <section>
            <h2 className="text-xl font-bold text-white tracking-tight mt-10 mb-4">
              Frequently asked questions
            </h2>
            {article.faq.map((f, i) => (
              <div key={i}>
                <h3 className="text-lg font-semibold text-white mt-8 mb-3">{f.q}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-4">{f.a}</p>
              </div>
            ))}
          </section>
        )}

        {/* Prev / Next navigation */}
        {(prev || next) && (
          <div className="mt-4 pt-8 border-t border-zinc-800 grid grid-cols-2 gap-4">
            <div>
              {next && (
                <Link href={`/articles/${next.id}`} className="group block">
                  <p className="text-xs text-zinc-600 mb-1">&larr; Older</p>
                  <p className="text-sm text-zinc-400 group-hover:text-zinc-200 transition-colors leading-snug line-clamp-2">
                    {next.title}
                  </p>
                  <p className="text-xs text-zinc-600 mt-0.5">
                    {formatDate(next.publishedAt)}
                  </p>
                </Link>
              )}
            </div>
            <div className="text-right">
              {prev && (
                <Link href={`/articles/${prev.id}`} className="group block">
                  <p className="text-xs text-zinc-600 mb-1">Newer &rarr;</p>
                  <p className="text-sm text-zinc-400 group-hover:text-zinc-200 transition-colors leading-snug line-clamp-2">
                    {prev.title}
                  </p>
                  <p className="text-xs text-zinc-600 mt-0.5">
                    {formatDate(prev.publishedAt)}
                  </p>
                </Link>
              )}
            </div>
          </div>
        )}
    </PageShell>
    </>
  );
}
