#!/usr/bin/env python3
"""Build 2026 Topps Stadium Club Baseball (local SQLite only).

One transaction. Reads scratchpad/scb.jsonl (1,231 appearance rows). Idempotent:
aborts if slug exists. Writes ONLY to local the-c-list.db — never Turso.
athlete_id is left NULL (post-seed / build-athletes assigns it).

Rulings:
  A  Tier Standard, sport Baseball, league MLB.
  B  Store the symbol-stripped `team` field (baseball convention; no (R)/(TM));
     period clubs kept as printed.
  C  Skubal stored as printed (Los Angeles Dodgers on base 53 / chrome 53).
  D  Rutschman stored as printed on every card (SC-9 Boston, base/chrome/auto Baltimore).
  E  "Jose Fernandez" links to stored jose-fernandez (handled by build-athletes).
  F  box_config: Hobby autos_per_box 1; Mega / Value Blaster no guarantee keys;
     Value Blaster boxes_per_case null; presale prices in per-format notes.
  No parallels, no pack odds (not published).
Name merges/splits (G/H/I) live in data/athlete-review-queue.csv (qid 384-386).
"""
import sqlite3, json, sys

DB = "the-c-list.db"
SLUG = "2026-topps-stadium-club-baseball"
SRC = "scratchpad/scb.jsonl"

IS_BASE = {"Base Set", "Base Cards Chrome Variation", "Base Design Variation"}
IS_AUTO = {
    "Base Card Autographs", "Savage Sluggers Autographs", "Performance Based Autographs",
    "Goin Yard Autographs", "Abstract Autographs", "In Case of Emergency Autographs",
    "Road to 3000 Autographs", "Cosigners", "Summers Symphony Signatures",
}

BOX_CONFIG = json.dumps({
    "hobby": {"cards_per_pack": 8, "packs_per_box": 16, "boxes_per_case": 12,
              "autos_per_box": 1, "notes": "1 autograph per box. Presale $119.99."},
    "mega": {"cards_per_pack": 10, "packs_per_box": 10, "boxes_per_case": 20,
             "notes": "100 cards per box. Presale $49.99."},
    "value_blaster": {"cards_per_pack": 10, "packs_per_box": 6, "boxes_per_case": None,
                      "notes": "60 cards per box. Presale $24.99."},
})
TOPPS_URL = "https://www.topps.com/pages/topps-stadium-club-baseball"
RELATED = json.dumps([{
    "url": "https://www.checklistinsider.com/2026-topps-stadium-club-baseball",
    "source": "Checklist Insider",
    "title": "2026 Topps Stadium Club Baseball — Checklist & Set Details",
    "description": "Full checklist, insert and autograph breakdown, and box details for 2026 Topps Stadium Club Baseball.",
}])


def main():
    rows = [json.loads(l) for l in open(SRC, encoding="utf-8") if l.strip()]

    db = sqlite3.connect(DB)
    db.execute("PRAGMA foreign_keys=OFF")
    cur = db.cursor()
    if cur.execute("SELECT id FROM sets WHERE slug=?", (SLUG,)).fetchone():
        sys.exit("ABORT: set already exists")

    cur.execute(
        """INSERT INTO sets (name, sport, season, league, tier, sample_image_url,
            pack_odds, box_config, release_date, slug, is_visible, created_at,
            topps_url, related_links)
           VALUES (?,?,?,?,?,?,?,?,?,?,?,datetime('now'),?,?)""",
        ("2026 Topps Stadium Club Baseball", "Baseball", "2026", "MLB", "Standard",
         f"/sets/{SLUG}.jpg", None, BOX_CONFIG, "2027-01-13", SLUG, 1, TOPPS_URL, RELATED))
    set_id = cur.lastrowid

    # insert_sets in file order of first appearance (no numbered subsets)
    order, seen = [], set()
    for r in rows:
        if r["subset"] not in seen:
            seen.add(r["subset"]); order.append(r["subset"])
    iset_id = {}
    for s in order:
        cur.execute(
            """INSERT INTO insert_sets (set_id, name, is_autograph, is_base, is_relic,
                is_booklet, print_run) VALUES (?,?,?,?,0,0,NULL)""",
            (set_id, s, 1 if s in IS_AUTO else 0, 1 if s in IS_BASE else 0))
        iset_id[s] = cur.lastrowid

    # players (per-set, unique by name; all subject_role athlete)
    players = {}
    def get_player(name):
        if name not in players:
            cur.execute(
                """INSERT INTO players (set_id, name, unique_cards, total_print_run,
                    one_of_ones, insert_set_count, subject_role)
                   VALUES (?,?,0,0,0,0,'athlete')""", (set_id, name))
            players[name] = cur.lastrowid
        return players[name]

    # appearances (team = symbol-stripped; formats NULL)
    app_id = {}
    for r in rows:
        s = r["subset"]
        pid = get_player(r["name"])
        cur.execute(
            """INSERT INTO player_appearances
                (player_id, insert_set_id, card_number, is_rookie, subset_tag, team, formats)
               VALUES (?,?,?,?,NULL,?,NULL)""",
            (pid, iset_id[s], r["card_number"], 1 if r.get("is_rookie") else 0, r["team"]))
        app_id[(s, r["card_number"], r["name"])] = cur.lastrowid

    # co-player links (bidirectional, from co_players arrays)
    colinks = 0
    for r in rows:
        co = r.get("co_players")
        if not co:
            continue
        a = app_id[(r["subset"], r["card_number"], r["name"])]
        for cn in co:
            cur.execute("INSERT INTO appearance_co_players (appearance_id, co_player_id) VALUES (?,?)",
                        (a, players[cn]))
            colinks += 1

    db.commit()
    print(f"set_id={set_id}  subsets={len(order)}  players={len(players)}  "
          f"appearances={len(rows)}  co_links={colinks}")
    db.close()


if __name__ == "__main__":
    main()
