/**
 * One-time backfill: populate appearance_co_players for all existing sets.
 * Safe to re-run — clears and rebuilds all co_player links.
 */
import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import { eq } from "drizzle-orm";
import path from "path";
import * as schema from "../src/lib/schema";
import { coPlayerLinkPairs } from "../src/lib/coPlayerLinks";

const { playerAppearances, appearanceCoPlayers, insertSets, sets } = schema;

async function backfill() {
  const dbPath = path.join(process.cwd(), "the-c-list.db");
  const sqlite = new Database(dbPath);
  sqlite.pragma("journal_mode = WAL");
  const db = drizzle(sqlite, { schema });

  console.log("Running migrations...");
  migrate(db, { migrationsFolder: "./drizzle/migrations" });

  // Clear all existing co_player links
  db.delete(appearanceCoPlayers).run();
  console.log("Cleared existing co_player links.");

  // Fetch all appearances
  const allAppearances = db
    .select({
      id: playerAppearances.id,
      insertSetId: playerAppearances.insertSetId,
      cardNumber: playerAppearances.cardNumber,
      playerId: playerAppearances.playerId,
    })
    .from(playerAppearances)
    .all();

  // Derive links from shared NUMBERED cards only; the guarded helper never
  // groups numberless rows (empty card_number), so they can't cross-link.
  const links = coPlayerLinkPairs(allAppearances);
  for (const link of links) {
    db.insert(appearanceCoPlayers)
      .values({ appearanceId: link.appearanceId, coPlayerId: link.coPlayerId })
      .run();
  }

  console.log(`Co-player links created: ${links.length}`);

  sqlite.close();
}

backfill().catch((err) => {
  console.error(err);
  process.exit(1);
});
