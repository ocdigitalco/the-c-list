#!/usr/bin/env python3
"""Build 2026 Topps Carbon Formula 1 (local SQLite only).

One transaction. Reads scratchpad/carbon.jsonl (394 appearance rows) and
scratchpad/carbonodds.jsonl (75 Hobby odds lines: 8 bare subset lines + 67
parallel lines). Idempotent: aborts if slug exists. Writes ONLY to local
the-c-list.db — never Turso. athlete_id is left NULL (post-seed assigns it).

Rulings:
  A  Tier Premium, sport Racing, league F1.
  B  Store team_as_printed (with (R)/(TM)), matching set 878.
  B.1 Mercedes normalized to stored "Mercedes-AMG PETRONAS Formula One(TM) Team".
  B.2/C Legends -> empty-string team; principals -> their constructor. All role athlete.
  D  Carbon Exposure / Carbonized parallel stored as "Gold", print_run 1, with note.
  E  SuperFractor spelling (as in the files).
  F  Guarantee keys: autos_per_box 1, relics_per_box 1, numbered_parallels_per_box 1.
  G  Lindblad flagged on CBDA-LLAL, Lawson not (as in the file).
"""
import sqlite3, json, sys

DB = "the-c-list.db"
SLUG = "2026-topps-carbon-formula-1"
CARBON = "scratchpad/carbon.jsonl"
ODDS = "scratchpad/carbonodds.jsonl"

# --- team normalization applied to team_as_printed (Ruling B/B.1/B.2) ---
TEAM_MAP = {
    "Mercedes-AMG PETRONAS Formula 1® Team": "Mercedes-AMG PETRONAS Formula One™ Team",
    "F1® Legend": "",  # legends carry no team value, matching set 878
}
def team_of(r):
    return TEAM_MAP.get(r["team_as_printed"], r["team_as_printed"])

# --- subset flags / print runs (keyed by subset name) ---
IS_BASE = {"Base Cards I", "Base Cards II"}
IS_AUTO = {
    "Carbon Autographs I", "Carbon Autographs II", "Carbon Bonds Dual Autographs",
    "Carbon Moments Autograph Inscriptions", "Carbon White and Gold Signatures",
    "Bodywork Autograph Relics", "Carbon Autograph Relics", "Carbon Dual Relic Autographs",
}
IS_RELIC = {
    "Bodywork Relics", "Carbon Cuts", "Carbon Premier Patches", "Triple Headers",
    "Bodywork Autograph Relics", "Carbon Autograph Relics", "Carbon Dual Relic Autographs",
}
SUBSET_PRINT_RUN = {
    "Carbon Moments Autograph Inscriptions": 3,
    "Carbon White and Gold Signatures": 10,
    "Bodywork Relics": 5,
    "Bodywork Autograph Relics": 5,
    "Carbon Autograph Relics": 30,
}
SUBSET_NOTES = {
    "Carbon Dual Relic Autographs": "Print run not published.",
}

# Ruling D note on the Carbon Exposure / Carbonized "Gold" parallel
GOLD_NOTE = ("Listed as SuperFractor 1/1 on the checklist; "
             "named Gold on the Topps odds sheet.")
GOLD_NOTE_SUBS = {"Carbon Exposure", "Carbonized"}

BOX_CONFIG = json.dumps({
    "hobby": {
        "cards_per_pack": 5, "packs_per_box": 1, "boxes_per_case": 5,
        "autos_per_box": 1, "relics_per_box": 1, "numbered_parallels_per_box": 1,
        "notes": ("Hobby only. Per box: 1 autograph, 1 relic and 1 numbered parallel "
                  "(autograph relics count toward the autograph)."),
    }
})
TOPPS_URL = "https://www.topps.com/pages/topps-carbon-formula-1"


def main():
    rows = [json.loads(l) for l in open(CARBON, encoding="utf-8") if l.strip()]
    odds = [json.loads(l) for l in open(ODDS, encoding="utf-8") if l.strip()]

    # pack_odds: bare subset line -> key = subset; parallel line -> "<subset> <parallel>"
    hobby = {}
    for o in odds:
        if o.get("parallel") is None:
            hobby[o["subset"]] = o["hobby"]
        else:
            hobby[f"{o['subset']} {o['parallel']}"] = o["hobby"]
    pack_odds = json.dumps({"hobby": hobby})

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
        ("2026 Topps Carbon Formula 1", "Racing", "2026", "F1", "Premium",
         f"/sets/{SLUG}.jpg", pack_odds, BOX_CONFIG, "2026-12-10", SLUG, 1,
         TOPPS_URL, None))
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
                is_booklet, print_run, notes) VALUES (?,?,?,?,?,0,?,?)""",
            (set_id, s, 1 if s in IS_AUTO else 0, 1 if s in IS_BASE else 0,
             1 if s in IS_RELIC else 0, SUBSET_PRINT_RUN.get(s), SUBSET_NOTES.get(s)))
        iset_id[s] = cur.lastrowid

    # parallels (from the 67 odds parallel lines)
    npar = 0
    for o in odds:
        if o.get("parallel") is None:
            continue
        s = o["subset"]
        note = GOLD_NOTE if (s in GOLD_NOTE_SUBS and o["parallel"] == "Gold") else None
        cur.execute(
            "INSERT INTO parallels (insert_set_id, name, print_run, exclusivity, note) VALUES (?,?,?,?,?)",
            (iset_id[s], o["parallel"], o.get("print_run"), None, note))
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

    # appearances (hobby-only -> formats NULL)
    app_id = {}
    for r in rows:
        s = r["subset"]
        pid = get_player(r["name"])
        cur.execute(
            """INSERT INTO player_appearances
                (player_id, insert_set_id, card_number, is_rookie, subset_tag, team, formats)
               VALUES (?,?,?,?,?,?,NULL)""",
            (pid, iset_id[s], r["card_number"], 1 if r.get("is_rookie") else 0,
             None, team_of(r)))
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
          f"appearances={len(rows)}  parallels={npar}  co_links={colinks}  "
          f"odds_keys={len(hobby)}")
    db.close()


if __name__ == "__main__":
    main()
