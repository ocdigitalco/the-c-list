/**
 * Post-seed chain — run after seeding a NEW set, BEFORE migrate-to-turso.ts.
 * Replaces the bare `build-athletes` step so a new set's players get both an
 * athlete_id and a headshot:
 *
 *   1. build-athletes        → assign athlete_id to the new set's players
 *   2. backfill-headshots    → sibling-copy ids from the same athletes' older
 *      --set <slug>            rows, external match the set's remaining NULLs,
 *                              normalize UFC urls
 *   3. build-athletes        → recompute athletes.headshot_url now that the
 *                              set's players carry ids
 *
 * Usage:
 *   npx tsx scripts/post-seed.ts --set <slug>
 *   npx tsx scripts/post-seed.ts --set <slug> --no-external   # sibling-copy only
 */
import { execFileSync } from "child_process";
import Database from "better-sqlite3";
import { findUnreadBoxGuaranteeKeys, READ_BOX_GUARANTEE_KEYS } from "../src/lib/boxGuarantees";

const args = process.argv.slice(2);
const slug = args.includes("--set") ? args[args.indexOf("--set") + 1] : null;
const noExternal = args.includes("--no-external");
if (!slug) {
  console.error("Usage: npx tsx scripts/post-seed.ts --set <slug> [--no-external]");
  process.exit(1);
}

function run(cmd: string, a: string[]) {
  console.log(`\n▶ ${cmd} ${a.join(" ")}`);
  execFileSync(cmd, a, { stdio: "inherit" });
}

run("npx", ["tsx", "scripts/build-athletes.ts"]);
run("npx", ["tsx", "scripts/backfill-headshots.ts", "--set", slug, ...(noExternal ? ["--no-external"] : [])]);
run("npx", ["tsx", "scripts/build-athletes.ts"]);

// Guard: a box_config must not carry an autograph/relic/memorabilia/patch
// guarantee key that no app code reads — those counts silently never surface
// (the set-923/913 dead-key class). Fail loudly before migrate.
console.log("\n▶ box_config guarantee-key check");
const db = new Database("the-c-list.db", { readonly: true });
const setRow = db.prepare("SELECT box_config FROM sets WHERE slug = ?").get(slug) as
  | { box_config: string | null }
  | undefined;
db.close();
const unread = findUnreadBoxGuaranteeKeys(setRow?.box_config ?? null);
if (unread.length > 0) {
  console.error(
    `\n✗ post-seed: box_config for "${slug}" has ${unread.length} hit-guarantee key(s) that no app code reads:`
  );
  for (const u of unread) {
    console.error(`    format "${u.format}": ${u.key} = ${JSON.stringify(u.value)}`);
  }
  console.error(
    `  Allowed guarantee keys: ${READ_BOX_GUARANTEE_KEYS.join(", ")}`
  );
  console.error(
    "  Use autos_per_box (plain autos + autograph relics) and relics_per_box, keep the breakdown in notes. See src/lib/boxGuarantees.ts."
  );
  process.exit(1);
}
console.log("  ✓ all box_config guarantee keys are read by the app.");

console.log(`\n✓ post-seed complete. Review scratchpad/headshot-fuzzy.csv, then run:\n    npx tsx scripts/migrate-to-turso.ts --set ${slug}`);
