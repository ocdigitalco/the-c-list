#!/usr/bin/env python3
"""Build 2026 Topps Black and White Baseball (local SQLite only).

One transaction. Reads scratchpad/bw.jsonl (345 card rows) and
scratchpad/bwodds.jsonl (51 odds lines: 10 bare subset lines + 41 parallel
lines). Idempotent: aborts if slug exists. Writes ONLY to local the-c-list.db
— never Turso. athlete_id is left NULL (post-seed / build-athletes assigns it).

Rulings:
  A  Tier Standard, sport Baseball, league MLB.
  B  Box key mega; notes "Sold as Mega and Hobby Lite boxes."
  C  Sticker Autographs use base_number as card_number; On-Card Autographs "".
  D  On-Card Autographs' parallel stored "Full Color" (odds-sheet name) with a
     note that the listing calls it Gold Ink.
  E  Teams NULL (source has none).
  F  Rookie flags from the final 35-name class (passed in via rookie_final.json),
     applied to every card of those players.
  G  Exclusivity "Mega"/"Hobby" derived from each parallel's single-format odds.
Print runs: every parallel print_run NULL + note "print run not published";
Golden Hour insert_set carries subset print_run 50 (the only published run).
Printed-spelling corrections: name stored corrected; printed form kept as a
per-appearance subset_tag note (Allen & Ginter precedent — no as-printed column).
"""
import sqlite3, json, sys

DB = "the-c-list.db"
SLUG = "2026-topps-black-and-white-baseball"
SRC = "scratchpad/bw.jsonl"
ODDS = "scratchpad/bwodds.jsonl"
ROOKIE = "scratchpad/bw_rookie_final.json"

IS_BASE = {"Base Cards", "Shortprint Image Variations", "Super Shortprint Image Variation"}
IS_AUTO = {"Sticker Autographs", "On-Card Autographs"}

# Subset-level box-format restriction (ruling G). NULL = available in both.
SUBSET_FORMATS = {
    "Golden Hour": ["hobby"],
    "Flashpoint": ["hobby"],
    "On-Card Autographs": ["hobby"],
    "Vintage Vantage": ["mega"],
}
# Only published print run is Golden Hour /50 (subset-level).
SUBSET_PRINT_RUN = {"Golden Hour": 50}

PARALLEL_NOTE = "print run not published"
# Ruling D: On-Card Autographs "Full Color" parallel carries the listing-name note.
ONCARD_FC_NOTE = "Listed as Gold Ink on the checklist listing."

BOX_CONFIG = json.dumps({
    "hobby": {
        "cards_per_pack": 8, "packs_per_box": 10, "boxes_per_case": 10,
        "autos_per_box": 1, "numbered_parallels_per_box": 5, "inserts_per_box": 14,
        "notes": ("1 autograph, 5 numbered parallels (/99 or less) and 14 inserts or "
                  "short prints per box."),
    },
    "mega": {
        "cards_per_pack": 8, "packs_per_box": 3, "boxes_per_case": None,
        "inserts_per_box": 1,
        "notes": ("Sold as Mega and Hobby Lite boxes. 3 Film Strip parallels and "
                  "1 Vintage Vantage insert per box."),
    },
})
TOPPS_URL = "https://www.topps.com/pages/topps-black-and-white-baseball"
RELATED = json.dumps([{
    "url": "https://ripped.topps.com/2026-topps-black-and-white-baseball-top-cards-collectors-guide/",
    "source": "Ripped by Topps",
    "title": "2026 Topps Black and White Baseball — Top Cards & Collector's Guide",
    "description": "Top cards, checklist highlights and box details for 2026 Topps Black and White Baseball.",
}])


def main():
    rows = [json.loads(l) for l in open(SRC, encoding="utf-8") if l.strip()]
    odds = [json.loads(l) for l in open(ODDS, encoding="utf-8") if l.strip()]
    rookie = set(json.load(open(ROOKIE, encoding="utf-8")))

    # pack_odds: nested {hobby, mega}; bare subset line -> key = subset,
    # parallel line -> "<subset> <parallel>". A format key is emitted only when
    # that line publishes odds for that format. Values are "1:X" strings.
    pack = {"hobby": {}, "mega": {}}
    for o in odds:
        key = o["subset"] if o["parallel"] is None else f"{o['subset']} {o['parallel']}"
        for fmt in ("hobby", "mega"):
            if fmt in o["odds"]:
                pack[fmt][key] = o["odds"][fmt]
    pack_odds = json.dumps(pack)

    # per-parallel exclusivity (ruling G): single-format odds -> that format's
    # label; both-format -> None.
    par_excl = {}
    for o in odds:
        if o["parallel"] is None:
            continue
        fmts = [f for f in ("hobby", "mega") if f in o["odds"]]
        lab = {"hobby": "Hobby", "mega": "Mega"}
        par_excl[(o["subset"], o["parallel"])] = lab[fmts[0]] if len(fmts) == 1 else None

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
        ("2026 Topps Black and White Baseball", "Baseball", "2026", "MLB", "Standard",
         f"/sets/{SLUG}.jpg", pack_odds, BOX_CONFIG, "2026-12-23", SLUG, 1,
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
                is_booklet, print_run) VALUES (?,?,?,?,0,0,?)""",
            (set_id, s, 1 if s in IS_AUTO else 0, 1 if s in IS_BASE else 0,
             SUBSET_PRINT_RUN.get(s)))
        iset_id[s] = cur.lastrowid

    # parallels (41 from the odds parallel lines); print_run NULL + note.
    npar = 0
    for o in odds:
        if o["parallel"] is None:
            continue
        s, pn = o["subset"], o["parallel"]
        note = PARALLEL_NOTE
        if s == "On-Card Autographs" and pn == "Full Color":
            note = f"{PARALLEL_NOTE}. {ONCARD_FC_NOTE}"
        cur.execute(
            "INSERT INTO parallels (insert_set_id, name, print_run, exclusivity, note) VALUES (?,?,?,?,?)",
            (iset_id[s], pn, None, par_excl[(s, pn)], note))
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

    # appearances. Ruling C card_number; team NULL; formats per subset.
    # Ruling F rookie flag on every card of the final class. Printed-spelling
    # note -> subset_tag.
    nrows = 0
    for r in rows:
        s = r["subset"]
        pid = get_player(r["name"])
        if s == "Sticker Autographs":
            cn = r["base_number"]
        elif s == "On-Card Autographs":
            cn = ""
        else:
            cn = r["card_number"]
        fmts = SUBSET_FORMATS.get(s)
        tag = None
        if "name_as_printed" in r:
            tag = f'printed "{r["name_as_printed"]}" on the checklist'
        cur.execute(
            """INSERT INTO player_appearances
                (player_id, insert_set_id, card_number, is_rookie, subset_tag, team, formats)
               VALUES (?,?,?,?,?,NULL,?)""",
            (pid, iset_id[s], cn, 1 if r["name"] in rookie else 0, tag,
             json.dumps(fmts) if fmts else None))
        nrows += 1

    db.commit()
    nflag = cur.execute("""SELECT COUNT(*) FROM player_appearances pa JOIN players p ON pa.player_id=p.id
                           WHERE p.set_id=? AND pa.is_rookie=1""", (set_id,)).fetchone()[0]
    print(f"set_id={set_id}  subsets={len(order)}  players={len(players)}  "
          f"appearances={nrows}  parallels={npar}  rookie_rows={nflag}  "
          f"hobby_keys={len(pack['hobby'])}  mega_keys={len(pack['mega'])}")
    db.close()


if __name__ == "__main__":
    main()
