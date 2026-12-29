#!/usr/bin/env python3
"""Build 2026 Topps MLS Black and White Soccer (local SQLite only).

One transaction. Reads scratchpad/mlsbw.jsonl (228 card rows) and
scratchpad/mlsbwodds.jsonl (32 odds lines: 4 bare subset lines + 28 parallel
lines). Idempotent: aborts if slug exists. Writes ONLY to local the-c-list.db
— never Turso. athlete_id is left NULL (post-seed / build-athletes assigns it).

Rulings (confirmed):
  A  Tier Standard, sport Soccer, league MLS, box key `hobby`
     (6/8/10, autos_per_box 1, numbered_parallels_per_box 4).
  B  All 88 autographs use source_number as card_number (auto parallel of a
     numbered card — follows 931 Sticker Autos, not its On-Card Autos).
  C  Silvetti's Base Card autograph flagged rookie too -> 60 rookie rows.
  D  St. Louis City SC (stored form) on both Hartel cards; base 75 keeps a
     subset_tag note "printed: St. Louis CITY SC".
  E  Autograph subset names without the dash, as in the file.
  F  All 28 parallels + Golden Hour: print_run NULL, note "print run not published".
Almiron: canonical "Miguel Almirón"; printed "Miguel Almiron" noted on the
autograph row via subset_tag (931 convention). Chris Armas new, role athlete.
Single box format -> player_appearances.formats left NULL (no availability chip).
pack_odds nested under `hobby`, values kept as "1:X" strings (931 precedent).
"""
import sqlite3, json, sys

DB = "the-c-list.db"
SLUG = "2026-topps-mls-black-and-white-soccer"
SRC = "scratchpad/mlsbw.jsonl"
ODDS = "scratchpad/mlsbwodds.jsonl"

IS_BASE = {"Base Cards"}
IS_AUTO = {
    "Base Card Autograph Parallel",
    "Global Impact Autograph Parallel",
    "Developmental Autograph Parallel",
}

PARALLEL_NOTE = "print run not published"

# Ruling D: Hartel base 75 is the only row whose printed club differs from the
# stored form. Normalize every team to the stored spelling, and note the printed
# form on that one card.
TEAM_NORMALIZE = {"St. Louis CITY SC": "St. Louis City SC"}
TEAM_PRINTED_NOTE = {"St. Louis CITY SC": "printed: St. Louis CITY SC"}

# Ruling C: Silvetti is rookie on his base, Developmental, Golden Hour and
# Developmental autograph cards but the file leaves his Base Card autograph
# unflagged. Force him rookie on every row so the class is uniform (60 rows).
ROOKIE_FORCE = {"Mateo Silvetti"}

BOX_CONFIG = json.dumps({
    "hobby": {
        "cards_per_pack": 6, "packs_per_box": 8, "boxes_per_case": 10,
        "autos_per_box": 1, "numbered_parallels_per_box": 4,
        "notes": "1 autograph and 4 numbered parallels per box.",
    },
})
TOPPS_URL = "https://www.topps.com/pages/topps-mls-black-and-white-soccer"
RELATED = json.dumps([{
    "url": "https://ripped.topps.com/2026-topps-mls-black-white-soccer-collector-guide/",
    "source": "Ripped by Topps",
    "title": "2026 Topps MLS Black and White Soccer — Collector Guide",
    "description": "Collector guide, checklist and box details for 2026 Topps MLS Black and White Soccer.",
}])


def main():
    rows = [json.loads(l) for l in open(SRC, encoding="utf-8") if l.strip()]
    odds = [json.loads(l) for l in open(ODDS, encoding="utf-8") if l.strip()]

    # pack_odds: nested under hobby. bare subset line -> key = subset,
    # parallel line -> "<subset> <parallel>". Values kept as "1:X" strings.
    pack = {"hobby": {}}
    for o in odds:
        key = o["subset"] if o["parallel"] is None else f"{o['subset']} {o['parallel']}"
        pack["hobby"][key] = o["hobby"]
    pack_odds = json.dumps(pack)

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
        ("2026 Topps MLS Black and White Soccer", "Soccer", "2026", "MLS", "Standard",
         f"/sets/{SLUG}.jpg", pack_odds, BOX_CONFIG, "2026-12-28", SLUG, 1,
         TOPPS_URL, RELATED))
    set_id = cur.lastrowid

    # insert_sets in file order of first appearance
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

    # parallels (28 from odds parallel lines); all print_run NULL + note.
    npar = 0
    for o in odds:
        if o["parallel"] is None:
            continue
        s, pn = o["subset"], o["parallel"]
        cur.execute(
            "INSERT INTO parallels (insert_set_id, name, print_run, exclusivity, note) VALUES (?,?,?,?,?)",
            (iset_id[s], pn, None, None, PARALLEL_NOTE))
        npar += 1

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

    # appearances. Ruling B: card_number = source_number on autographs, else the
    # card's own number. Ruling D: normalize team, note printed club on base 75.
    # Ruling C rookie flag (Silvetti base auto carried in the file is handled
    # below). formats NULL (single box format). name_as_printed -> subset_tag note.
    nrows = 0
    for r in rows:
        s = r["subset"]
        pid = get_player(r["name"])
        cn = r["source_number"] if s in IS_AUTO else r["card_number"]
        team_raw = r["team"]
        team = TEAM_NORMALIZE.get(team_raw, team_raw)
        is_rc = 1 if (r.get("is_rookie") or r["name"] in ROOKIE_FORCE) else 0
        # subset_tag: printed name (931 convention) OR printed club note.
        tag = None
        if r.get("name_as_printed"):
            tag = f'printed "{r["name_as_printed"]}" on the checklist'
        elif team_raw in TEAM_PRINTED_NOTE:
            tag = TEAM_PRINTED_NOTE[team_raw]
        cur.execute(
            """INSERT INTO player_appearances
                (player_id, insert_set_id, card_number, is_rookie, subset_tag, team, formats)
               VALUES (?,?,?,?,?,?,NULL)""",
            (pid, iset_id[s], cn, is_rc, tag, team))
        nrows += 1

    db.commit()
    nflag = cur.execute(
        """SELECT COUNT(*) FROM player_appearances pa JOIN players p ON pa.player_id=p.id
           WHERE p.set_id=? AND pa.is_rookie=1""", (set_id,)).fetchone()[0]
    nauto = cur.execute(
        """SELECT COUNT(*) FROM player_appearances pa JOIN insert_sets i ON pa.insert_set_id=i.id
           WHERE i.set_id=? AND i.is_autograph=1""", (set_id,)).fetchone()[0]
    nauto_cn = cur.execute(
        """SELECT COUNT(*) FROM player_appearances pa JOIN insert_sets i ON pa.insert_set_id=i.id
           WHERE i.set_id=? AND i.is_autograph=1 AND pa.card_number<>''""", (set_id,)).fetchone()[0]
    print(f"set_id={set_id}  subsets={len(order)}  players={len(players)}  "
          f"appearances={nrows}  parallels={npar}  rookie_rows={nflag}  "
          f"auto_rows={nauto}  auto_rows_with_cardnum={nauto_cn}  "
          f"hobby_keys={len(pack['hobby'])}")
    db.close()


if __name__ == "__main__":
    main()
