#!/usr/bin/env python3
"""Build 2025-26 Topps Merlin UEFA Club Competitions (local SQLite only).

One transaction. Reads scratchpad/merlin.jsonl (784 appearance rows) and
scratchpad/merlinpar.jsonl (142 parallels). Idempotent: aborts if slug exists.
Writes ONLY to local the-c-list.db — never Turso. athlete_id is left NULL
(build-athletes.ts assigns it next).

Ruling B: every file "Merlins X" subset is stored apostrophised "Merlin's X".
Ruling C: 1/1 refractor spelling is "SuperFractor" (already in the file).
"""
import sqlite3, json, sys

DB = "the-c-list.db"
SLUG = "2025-26-topps-merlin-uefa-club-competitions"
MERLIN = "scratchpad/merlin.jsonl"
PAR = "scratchpad/merlinpar.jsonl"

# file subset -> DB subset name (Ruling B: apostrophise every "Merlins")
RENAME = {
    "Merlins National Heroes": "Merlin's National Heroes",
    "Merlins Gamers": "Merlin's Gamers",
    "Merlins Masters": "Merlin's Masters",
    "Merlins Apprentices": "Merlin's Apprentices",
    "Merlins 1996 30th Anniversary Card": "Merlin's 1996 30th Anniversary Card",
    "Merlins Gold Autographs": "Merlin's Gold Autographs",
    "Merlins Masters and Apprentices Dual Autograph Card": "Merlin's Masters and Apprentices Dual Autograph Card",
    "Merlins Match Ball Signatures": "Merlin's Match Ball Signatures",
}
def dbname(fsub): return RENAME.get(fsub, fsub)

# flags keyed by DB subset name
AUTO = {"Autograph Cards","Mystic Nights Autographs","Ageless Alchemy Autographs",
    "Merlin's Gold Autographs","Superpowered Synergies Dual Autograph Card",
    "Merlin's Masters and Apprentices Dual Autograph Card","Marks of Excellence",
    "Merlin's Match Ball Signatures"}
IS_BASE = {"Base","Rookie Image Variations"}
IS_RELIC = {"Merlin's Match Ball Signatures"}
SUBSET_PRINT_RUN = {"Renaissance Stained Glass": 1}

# formats (box keys) per DB subset; absent = all formats (NULL)
FORMATS = {
    "Enchanting": ["hobby","delight","value_blaster"],
    "Mystic Nights": ["hobby","delight","value_blaster"],
    "Ageless Alchemy": ["hobby","delight","value_blaster"],
    "Merlin's National Heroes": ["hobby","delight","value_blaster"],
    "Merlin's Gamers": ["value_blaster"],
    "Merlin's Masters": ["master_apprentice"],
    "Merlin's Apprentices": ["master_apprentice"],
    "The Grail": ["hobby"],
    "Mystic Nights Autographs": ["hobby","delight","value_blaster"],
    "Ageless Alchemy Autographs": ["hobby","delight","value_blaster"],
    "Merlin's Gold Autographs": ["delight"],
    "Superpowered Synergies Dual Autograph Card": ["hobby","delight","value_blaster"],
    "Merlin's Masters and Apprentices Dual Autograph Card": ["master_apprentice"],
    "Marks of Excellence": ["hobby","delight","value_blaster"],
    "Merlin's Match Ball Signatures": ["hobby"],
}

BOX_CONFIG = json.dumps({
    "hobby": {"cards_per_pack":4,"packs_per_box":18,"boxes_per_case":12,
              "autos_per_box":1,"numbered_parallels_per_box":4,
              "notes":"Per box: 1 autograph and 4 numbered parallels."},
    "delight": {"cards_per_pack":12,"packs_per_box":1,"boxes_per_case":6,
                "autos_per_box":2,"notes":"Breaker Delight. Per box: 2 autographs."},
    "master_apprentice": {"cards_per_pack":10,"packs_per_box":4,"boxes_per_case":None,
                          "autos_per_box":1,
                          "notes":"Master & Apprentice. Per box: 1 autograph. Case size not published."},
    "value_blaster": {"cards_per_pack":4,"packs_per_box":7,"boxes_per_case":None,
                      "numbered_parallels_per_box":1,
                      "notes":"Value Blaster. Per box: 1 numbered parallel. Case size not published."},
})

RELATED = json.dumps([
    {"url":"https://ripped.topps.com/topps-merlin-ucc-2025-26-history",
     "source":"Topps RIPPED",
     "title":"Topps Merlin UEFA Club Competitions 2025-26: History & Guide",
     "description":"How Merlin's 1990s UEFA sticker brand returns on Chrome stock, and what the 2025-26 release carries."},
    {"url":"https://ripped.topps.com/topps-merlin-uefa-club-competitions-2025-26-renaissance-design",
     "source":"Topps RIPPED",
     "title":"Behind the Design: 2025-26 Topps Merlin UCC Renaissance",
     "description":"The art direction behind the rare Renaissance insert and its 1/1 Stained Glass chase cards."},
])
TOPPS_URL = "https://www.topps.com/pages/topps-ucc-merlin"


def main():
    rows = [json.loads(l) for l in open(MERLIN, encoding="utf-8") if l.strip()]
    pars = [json.loads(l) for l in open(PAR, encoding="utf-8") if l.strip()]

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
        ("2025-26 Topps Merlin UEFA Club Competitions","Soccer","2025-26","UEFA","Merlin",
         f"/sets/{SLUG}.jpg", None, BOX_CONFIG, "2026-12-10", SLUG, 1, TOPPS_URL, RELATED))
    set_id = cur.lastrowid

    # insert_sets in file order of first appearance
    order = []
    seen = set()
    for r in rows:
        d = dbname(r["subset"])
        if d not in seen:
            seen.add(d); order.append(d)
    iset_id = {}
    for d in order:
        cur.execute(
            """INSERT INTO insert_sets (set_id, name, is_autograph, is_base, is_relic,
                is_booklet, print_run) VALUES (?,?,?,?,?,0,?)""",
            (set_id, d, 1 if d in AUTO else 0, 1 if d in IS_BASE else 0,
             1 if d in IS_RELIC else 0, SUBSET_PRINT_RUN.get(d)))
        iset_id[d] = cur.lastrowid

    # parallels (attach to renamed subsets; note on the single NULL-run Base Refractor)
    npar = 0
    for p in pars:
        d = dbname(p["subset"])
        note = "unnumbered" if (d == "Base" and p["name"] == "Refractor" and p["print_run"] is None) else None
        cur.execute(
            "INSERT INTO parallels (insert_set_id, name, print_run, exclusivity, note) VALUES (?,?,?,?,?)",
            (iset_id[d], p["name"], p["print_run"], p.get("exclusivity"), note))
        npar += 1

    # players (per-set, unique by name)
    players = {}
    def get_player(name):
        if name not in players:
            cur.execute(
                """INSERT INTO players (set_id, name, unique_cards, total_print_run,
                    one_of_ones, insert_set_count, subject_role)
                   VALUES (?,?,0,0,0,0,'athlete')""", (set_id, name))
            players[name] = cur.lastrowid
        return players[name]

    # appearances
    app_id = {}  # (dbsub, card_number, name) -> appearance id
    for r in rows:
        d = dbname(r["subset"])
        pid = get_player(r["name"])
        fmt = FORMATS.get(d)
        cur.execute(
            """INSERT INTO player_appearances
                (player_id, insert_set_id, card_number, is_rookie, subset_tag, team, formats)
               VALUES (?,?,?,?,?,?,?)""",
            (pid, iset_id[d], r["card_number"], 1 if r["is_rookie"] else 0, None,
             r["team"], json.dumps(fmt) if fmt else None))
        app_id[(d, r["card_number"], r["name"])] = cur.lastrowid

    # co-player links (bidirectional, from co_players arrays)
    colinks = 0
    for r in rows:
        co = r.get("co_players")
        if not co: continue
        d = dbname(r["subset"])
        a = app_id[(d, r["card_number"], r["name"])]
        for cn in co:
            cur.execute("INSERT INTO appearance_co_players (appearance_id, co_player_id) VALUES (?,?)",
                        (a, players[cn]))
            colinks += 1

    db.commit()
    print(f"set_id={set_id}  subsets={len(order)}  players={len(players)}  "
          f"appearances={len(rows)}  parallels={npar}  co_links={colinks}")
    db.close()


if __name__ == "__main__":
    main()
