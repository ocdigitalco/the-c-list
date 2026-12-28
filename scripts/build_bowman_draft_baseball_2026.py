#!/usr/bin/env python3
"""Build 2026 Bowman Draft Baseball (local SQLite only).

One transaction. Reads scratchpad/bd.jsonl (1,259 appearance rows) and
scratchpad/bdpar.jsonl (145 parallels). Idempotent: aborts if slug exists.
Writes ONLY to local the-c-list.db — never Turso. athlete_id is left NULL
(post-seed / build-athletes assigns it).

Rulings:
  A  Tier Standard, sport Baseball, league MLB.
  B  Jumbo box key `jumbo`; Hobby 1 auto, Jumbo 3 autos; prices in per-format notes.
  C  Five Mega Box subsets -> formats ["mega"]; a `mega` box key, null numbers,
     "Configuration TBA". The "Hobby, Jumbo & Breaker Delight" subsets ->
     formats ["hobby","jumbo"]; everything else NULL.
  D  Breaker Delight / Variety Pack are parallel exclusivity only; no box keys.
  E  Printing Plates one row, print_run 1 (file already shaped this way).
  F  13 unnumbered parallels: print_run NULL, note "unnumbered".
  G  College as the team on College Variation and College Autograph Jumbo Relics.
  H  No rookie flags; no 1st-Bowman marker.
  +2 Normalize the parallel name "SuperFractor" -> "Superfractor" (precedent 52/875/863).
Two Dream Draft Picks subsets are zero-card ("Checklist not yet published.") with
nine parallels each. AJ Gracia's printed "A.J. Gracia" kept as a subset_tag note.
Luis Hernández accent merge lives in data/athlete-review-queue.csv (qid 387).
"""
import sqlite3, json, sys

DB = "the-c-list.db"
SLUG = "2026-bowman-draft-baseball"
SRC = "scratchpad/bd.jsonl"
PARSRC = "scratchpad/bdpar.jsonl"

# --- subset classification ---
IS_BASE = {
    "Base Cards", "Base Cards Chrome Variation", "Chrome Prospect PackFractor Variation",
    "Image Variations", "Chrome Prospect College Variation", "Chrome Prospects Mega Box",
    "Chrome Prospects Mega Box Image Variation",
}
IS_AUTO = {
    "Chrome Prospect Autograph Variation", "Chrome Prospect Autographs Gold Ink Variation",
    "Chrome Prospect PackFractor Autograph Variation", "Draft Prospect Portrait Autographs",
    "Achromatic Autographs", "Prospect Dual Autographs", "Uncharted Skies Autograph Parallel",
    "Blast Radius Autograph Parallel", "Bowman in Action Autograph Parallel",
    "Image Variations Autograph Parallel", "Chrome Prospects Mega Box Image Variation Autograph Parallel",
    "Chrome Prospect Autograph Variation - Mega Box", "College Autograph Jumbo Relics",
    "Dream Draft Picks Autograph Variation",
}
IS_RELIC = {"College Autograph Jumbo Relics"}

# Zero-card TBA subsets (created in subset order after their first parallel reference,
# but we want them in a sensible place; inserted explicitly, see ORDER_EXTRA).
TBA_SUBSETS = ["Dream Draft Picks", "Dream Draft Picks Autograph Variation"]
TBA_NOTE = "Checklist not yet published."

SUBSET_PRINT_RUN = {
    "Chrome Prospect PackFractor Variation": 89,
    "Chrome Prospect Autographs Gold Ink Variation": 15,
    "Chrome Prospect PackFractor Autograph Variation": 89,
    "Draft Prospect Portrait Autographs": 10,
    "Image Variations Autograph Parallel": 99,
}

# Ruling C formats.
MEGA_SUBSETS = {
    "Chrome Prospects Mega Box", "Uncharted Skies Mega Box",
    "Chrome Prospects Mega Box Image Variation",
    "Chrome Prospects Mega Box Image Variation Autograph Parallel",
    "Chrome Prospect Autograph Variation - Mega Box",
}
HJB_SUBSETS = {  # "Hobby, Jumbo & Breaker Delight" -> ["hobby","jumbo"]
    "Chrome Prospect College Variation", "Chrome Prospect Autographs Gold Ink Variation",
    "Chrome Prospect PackFractor Autograph Variation", "Image Variations Autograph Parallel",
    "Bowman in Action Autograph Parallel", "Draft Prospect Portrait Autographs",
    "Dream Draft Picks", "Dream Draft Picks Autograph Variation", "Prospect Dual Autographs",
    "Uncharted Skies Autograph Parallel", "College Autograph Jumbo Relics",
    "Blast Radius", "Bowman in Action", "Uncharted Skies",
}
def formats_for(sub):
    if sub in MEGA_SUBSETS: return ["mega"]
    if sub in HJB_SUBSETS: return ["hobby", "jumbo"]
    return None

BOX_CONFIG = json.dumps({
    "hobby": {"cards_per_pack": 8, "packs_per_box": 20, "boxes_per_case": 12,
              "autos_per_box": 1,
              "notes": ("1 autograph per box. First year Bowman Draft has a one-autograph "
                        "Hobby box (earlier years were Jumbo and Super Jumbo). Presale $239.99.")},
    "jumbo": {"cards_per_pack": 24, "packs_per_box": 12, "boxes_per_case": 8,
              "autos_per_box": 3, "notes": "3 autographs per box. Presale $539.99."},
    "mega": {"cards_per_pack": None, "packs_per_box": None, "boxes_per_case": None,
             "notes": "Configuration TBA."},
})
TOPPS_URL = "https://www.topps.com/pages/bowman-draft-baseball"
RELATED = json.dumps([{
    "url": "https://ripped.topps.com/bowman-draft-brand-history-product",
    "source": "Ripped by Topps",
    "title": "Bowman Draft — Brand History & Product",
    "description": "Brand history and product overview for Bowman Draft Baseball.",
}])


def main():
    rows = [json.loads(l) for l in open(SRC, encoding="utf-8") if l.strip()]
    pars = [json.loads(l) for l in open(PARSRC, encoding="utf-8") if l.strip()]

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
        ("2026 Bowman Draft Baseball", "Baseball", "2026", "MLB", "Standard",
         f"/sets/{SLUG}.jpg", None, BOX_CONFIG, "2027-01-13", SLUG, 1, TOPPS_URL, RELATED))
    set_id = cur.lastrowid

    # Subset order: card subsets in file order, then the two TBA subsets.
    order, seen = [], set()
    for r in rows:
        if r["subset"] not in seen:
            seen.add(r["subset"]); order.append(r["subset"])
    for t in TBA_SUBSETS:
        if t not in seen:
            seen.add(t); order.append(t)

    iset_id = {}
    for s in order:
        note = TBA_NOTE if s in TBA_SUBSETS else None
        cur.execute(
            """INSERT INTO insert_sets (set_id, name, is_autograph, is_base, is_relic,
                is_booklet, print_run, notes) VALUES (?,?,?,?,?,0,?,?)""",
            (set_id, s, 1 if s in IS_AUTO else 0, 1 if s in IS_BASE else 0,
             1 if s in IS_RELIC else 0, SUBSET_PRINT_RUN.get(s), note))
        iset_id[s] = cur.lastrowid

    # Parallels (145). print_run as given; note "unnumbered" when null. Normalize
    # "SuperFractor" -> "Superfractor".
    npar = 0
    for p in pars:
        s = p["subset"]
        if s not in iset_id:
            sys.exit(f"ABORT: parallel references unknown subset {s!r}")
        name = "Superfractor" if p["name"] == "SuperFractor" else p["name"]
        note = "unnumbered" if p["print_run"] is None else None
        cur.execute(
            "INSERT INTO parallels (insert_set_id, name, print_run, exclusivity, note) VALUES (?,?,?,?,?)",
            (iset_id[s], name, p["print_run"], p.get("exclusivity"), note))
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

    # appearances. team = r["team"] (symbol-stripped, colleges included). formats per
    # ruling C. AJ Gracia printed-name -> subset_tag note. No rookie flags (ruling H).
    app_id = {}
    for r in rows:
        s = r["subset"]
        pid = get_player(r["name"])
        fmts = formats_for(s)
        tag = None
        if "name_as_printed" in r:
            tag = f'printed "{r["name_as_printed"]}" on the checklist'
        cur.execute(
            """INSERT INTO player_appearances
                (player_id, insert_set_id, card_number, is_rookie, subset_tag, team, formats)
               VALUES (?,?,?,0,?,?,?)""",
            (pid, iset_id[s], r["card_number"], tag, r["team"],
             json.dumps(fmts) if fmts else None))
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
    ncards = len({(r["subset"], r["card_number"]) for r in rows if r["card_number"]})
    print(f"set_id={set_id}  subsets={len(order)}  players={len(players)}  "
          f"appearances={len(rows)}  distinct_cards={ncards}  parallels={npar}  co_links={colinks}")
    db.close()


if __name__ == "__main__":
    main()
