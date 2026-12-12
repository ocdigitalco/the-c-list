/**
 * Build-time generator: data/athlete-former-slugs.csv → src/generated/formerAthleteSlugs.json
 *
 * The CSV is the human-readable source of truth (seeded once, auto-appended by
 * build-athletes.ts). The runtime (src/lib/athletes/formerSlugs.ts) imports the
 * emitted JSON so the subject routes never read the filesystem per request.
 *
 * Wired into `npm run build` / `npm run dev` via the prebuild/predev lifecycle
 * scripts so the map can never go stale against the CSV.
 */
import fs from "fs";
import path from "path";

const CSV = path.join(process.cwd(), "data", "athlete-former-slugs.csv");
const OUT = path.join(process.cwd(), "src", "generated", "formerAthleteSlugs.json");
const VALID_KINDS = new Set(["player", "character", "person", "team"]);

function parseCSV(text: string): string[][] {
  return text
    .split(/\r?\n/)
    .filter((l) => l.length > 0)
    .map((l) => l.split(","));
}

const rows = parseCSV(fs.readFileSync(CSV, "utf8"));
const header = rows[0];
const idx = Object.fromEntries(header.map((h, i) => [h, i])) as Record<string, number>;
for (const req of ["old_slug", "canonical_slug", "page_kind"]) {
  if (idx[req] === undefined) throw new Error(`athlete-former-slugs.csv missing required column "${req}"`);
}

const map: Record<string, { canonicalSlug: string; pageKind: string }> = {};
for (const r of rows.slice(1)) {
  const oldSlug = r[idx.old_slug]?.trim();
  const canonicalSlug = r[idx.canonical_slug]?.trim();
  const pageKind = r[idx.page_kind]?.trim();
  if (!oldSlug) continue;
  if (!canonicalSlug) throw new Error(`athlete-former-slugs.csv: "${oldSlug}" has no canonical_slug`);
  if (!VALID_KINDS.has(pageKind)) throw new Error(`athlete-former-slugs.csv: "${oldSlug}" has invalid page_kind "${pageKind}"`);
  if (oldSlug === canonicalSlug) throw new Error(`athlete-former-slugs.csv: "${oldSlug}" redirects to itself`);
  if (map[oldSlug]) throw new Error(`athlete-former-slugs.csv: duplicate old_slug "${oldSlug}"`);
  if (map[canonicalSlug] !== undefined) throw new Error(`athlete-former-slugs.csv: "${oldSlug}" -> "${canonicalSlug}" would chain (target is itself a former slug)`);
  map[oldSlug] = { canonicalSlug, pageKind };
}
// A target must not itself be a former slug (no redirect chains), in either order.
for (const [oldSlug, { canonicalSlug }] of Object.entries(map)) {
  if (map[canonicalSlug]) throw new Error(`athlete-former-slugs.csv: "${oldSlug}" -> "${canonicalSlug}" chains (target is also a former slug)`);
}

const sorted = Object.fromEntries(Object.entries(map).sort(([a], [b]) => a.localeCompare(b)));
fs.writeFileSync(OUT, JSON.stringify(sorted, null, 2) + "\n");
console.log(`former-athlete-slugs: wrote ${Object.keys(sorted).length} entries -> src/generated/formerAthleteSlugs.json`);
