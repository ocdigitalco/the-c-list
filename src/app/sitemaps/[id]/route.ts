import { SITE_URL } from "@/lib/setSeo";
import { sitemapChunks, chunkEntries, xmlEscape } from "@/lib/athletes/sitemap";

// One sitemap child. The numeric id indexes into sitemapChunks() (shared with the
// index route): 0 = statics + articles, then master-subject chunks, set pages,
// update posts, and per-set athlete/team chunks when the flag is on. Cached daily.
export const revalidate = 86400;

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const chunk = parseInt(id.replace(/\.xml$/, ""), 10);
  if (!Number.isFinite(chunk) || chunk < 0) {
    return new Response("Not found", { status: 404 });
  }

  const chunks = await sitemapChunks();
  const desc = chunks[chunk];
  if (!desc) {
    return new Response("Not found", { status: 404 });
  }

  const entries = await chunkEntries(desc);
  const now = new Date().toISOString();

  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    entries
      .map((e) => {
        const lastmod = e.noLastmod ? "" : `<lastmod>${e.lastmod ?? now}</lastmod>`;
        // Home ("/") canonicalises to the bare origin (Next drops the root slash),
        // so emit SITE_URL without a trailing slash to match the page's canonical.
        const loc = e.path === "/" ? SITE_URL : `${SITE_URL}${e.path}`;
        return `  <url><loc>${xmlEscape(loc)}</loc>${lastmod}<changefreq>${e.freq}</changefreq></url>`;
      })
      .join("\n") +
    `\n</urlset>\n`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=86400",
    },
  });
}
