import { SITE_URL } from "@/lib/setSeo";
import { sitemapChunks, xmlEscape } from "@/lib/athletes/sitemap";

// Sitemap index → one child per chunk. The chunk layout (statics, master-subject
// chunks, set pages, update posts, and — when SITEMAP_INCLUDE_SET_SUBJECTS is on
// — per-set athlete/team chunks) comes from sitemapChunks(), so the index and the
// /sitemaps/[id] route always agree on which id maps to what. Cached daily.
export const revalidate = 86400;

export async function GET() {
  const chunks = await sitemapChunks();
  const now = new Date().toISOString();

  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    chunks
      .map(
        (_c, id) =>
          `  <sitemap><loc>${xmlEscape(`${SITE_URL}/sitemaps/${id}.xml`)}</loc><lastmod>${now}</lastmod></sitemap>`
      )
      .join("\n") +
    `\n</sitemapindex>\n`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=86400",
    },
  });
}
