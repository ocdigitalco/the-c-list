"""
Seed: 2026 Topps Star Wars Masterwork (set build).
Data-driven from scratchpad/swmw.jsonl (699 appearance rows) and
scratchpad/swmwodds.jsonl (105 odds lines). Loads from disk; nothing transcribed.

Writes ONLY the local SQLite DB (the-c-list.db). One transaction, FK off.
Abort guards: refuse if the slug already exists, or if file totals drift.

Rulings applied (Tyler, GO):
  A tier Premium, sport Entertainment, league Star Wars, box key hobby
  B subset names = PDF headers
  C relic piece in subset_tag; relic-auto = "as {Character} · {Piece}"
  D Sketch Cards subset print_run 1; Book/Panoramic/Triptych parallels print_run 1, own odds
  E Printing Plates one combined 1/1 parallel per card type (already one line per type in the sheet)
  F relic & relic-auto ladders duplicated across Relics I & II (sheet shares the lines)
  G Base Blue NULL note "unnumbered"; Pen Relic + Ultimate Book Card print_run NULL "print run not published"
  H the 3 relic-autograph card types: subset print_run 10
  I Ultimate Book Card: "Redemption" in insert-set notes; the ten signer rows keep plain "as {Character}" tags
  Multi-signer storage = Model B (885): one appearance per signer, symmetric co-links.
  "The Dark Lord" (MAUL-23 event) gets team="Dark Lord" so build-athletes' split_by_team
      carve (queue row) routes it to its own athlete slug, away from the stored character page.
Usage: python3 scripts/seed_star_wars_masterwork_2026.py
"""
import sqlite3, os, json, re, unicodedata, sys

DB_PATH = os.path.join(os.path.dirname(__file__), "..", "the-c-list.db")
SLUG = "2026-topps-star-wars-masterwork"
HERE = os.path.dirname(__file__)
CARDS = os.path.join(HERE, "..", "scratchpad", "swmw.jsonl")
ODDS  = os.path.join(HERE, "..", "scratchpad", "swmwodds.jsonl")

cards = [json.loads(l) for l in open(CARDS) if l.strip()]
odds  = [json.loads(l) for l in open(ODDS)  if l.strip()]

# ── Subset order (PDF headers) + insert_sets metadata ────────────────────────
SUBSET_ORDER = [
    "Characters", "Balance of the Force", "Dark Lord", "Live From",
    "Rogue One 10 Years", "Cosmic Chronicles", "Sidekicks Special", "Sketch Cards",
    "On Card Autograph", "Galactic Credits Autographs", "Duo Autograph",
    "Trio Autograph", "Quad Autograph", "Ultimate Autograph Book Card",
    "Autograph Pen Relic", "The Razor Crest Relic",
    "The Mandalorian and Grogu Relics I", "The Mandalorian and Grogu Relics II",
    "The Razor Crest Relic Autographs", "The Mandalorian and Grogu Relics I Autographs",
    "The Mandalorian and Grogu Relics II Autographs",
]
SUBSET_META = {
    "Characters":                    dict(is_base=1),
    "Sketch Cards":                  dict(print_run=1),                                   # ruling D
    "On Card Autograph":             dict(is_autograph=1),
    "Galactic Credits Autographs":   dict(is_autograph=1),
    "Duo Autograph":                 dict(is_autograph=1),
    "Trio Autograph":                dict(is_autograph=1),
    "Quad Autograph":                dict(is_autograph=1),
    "Ultimate Autograph Book Card":  dict(is_autograph=1, is_booklet=1,
                                          notes="Redemption. Print run not published."),  # rulings I + G
    "Autograph Pen Relic":           dict(is_autograph=1, is_relic=1,
                                          notes="Print run not published."),              # ruling G
    "The Razor Crest Relic":                         dict(is_relic=1),
    "The Mandalorian and Grogu Relics I":            dict(is_relic=1),
    "The Mandalorian and Grogu Relics II":           dict(is_relic=1),
    "The Razor Crest Relic Autographs":              dict(is_autograph=1, is_relic=1, print_run=10),  # ruling H
    "The Mandalorian and Grogu Relics I Autographs": dict(is_autograph=1, is_relic=1, print_run=10),
    "The Mandalorian and Grogu Relics II Autographs":dict(is_autograph=1, is_relic=1, print_run=10),
}
SKETCH_VERSION_PARALLELS = {"Book Cards", "Panoramic Cards", "Triptych Cards"}  # ruling D -> print_run 1

# ── Pre-flight assertions (abort on drift) ───────────────────────────────────
assert len(cards) == 699, f"expected 699 card rows, got {len(cards)}"
assert len(odds) == 105, f"expected 105 odds lines, got {len(odds)}"
file_subsets = {c["subset"] for c in cards}
assert file_subsets == set(SUBSET_ORDER), f"subset mismatch: {file_subsets ^ set(SUBSET_ORDER)}"

db = sqlite3.connect(DB_PATH)
db.execute("PRAGMA foreign_keys=OFF")

# Abort if the set already exists.
if db.execute("SELECT id FROM sets WHERE slug = ?", (SLUG,)).fetchone():
    print(f"ABORT: a set with slug {SLUG!r} already exists. Nothing written.")
    db.close(); sys.exit(1)

def slugify(text):
    s = unicodedata.normalize('NFKD', text).encode('ascii', 'ignore').decode('ascii')
    s = s.lower().strip()
    s = re.sub(r'[^\w\s-]', '', s)
    s = re.sub(r'[\s_]+', '-', s)
    return re.sub(r'-+', '-', s).strip('-')

try:
    # ── Set row ──────────────────────────────────────────────────────────────
    box_config = json.dumps({"hobby": {
        "cards_per_pack": 5, "packs_per_box": 4, "boxes_per_case": 8,
        "autos_per_box": 2,
        "notes": "Each master box holds 4 mini-boxes; odds are per mini-box.",
    }})
    db.execute(
        """INSERT INTO sets (name, sport, season, league, tier, slug, is_visible,
                             sample_image_url, release_date, box_config, topps_url, created_at)
           VALUES ('2026 Topps Star Wars Masterwork','Entertainment','2026','Star Wars','Premium',
                   ?, 1, ?, '2026-12-30', ?, 'https://www.topps.com/pages/topps-masterwork-star-wars',
                   '2026-12-30T12:00:00Z')""",
        (SLUG, f"/sets/{SLUG}.jpg", box_config),
    )
    SET_ID = db.execute("SELECT last_insert_rowid()").fetchone()[0]
    print(f"Created set ID: {SET_ID}")

    # ── Players (per-set) ────────────────────────────────────────────────────
    _slug_used = set()
    _pid = {}  # name -> player id
    def get_or_create(name, role):
        if name in _pid:
            return _pid[name]
        base = slugify(name) or "subject"
        cand, i = base, 2
        while cand in _slug_used:
            cand = f"{base}-{i}"; i += 1
        _slug_used.add(cand)
        db.execute(
            "INSERT INTO players (set_id,name,slug,unique_cards,total_print_run,one_of_ones,insert_set_count,subject_role) "
            "VALUES (?,?,?,0,0,0,0,?)", (SET_ID, name, cand, role))
        pid = db.execute("SELECT last_insert_rowid()").fetchone()[0]
        _pid[name] = pid
        return pid

    # role-per-name consistency guard: first role wins, warn on any conflict
    role_of = {}
    for c in cards:
        role_of.setdefault(c["name"], c["role"])
    conflicts = sorted({c["name"] for c in cards if role_of[c["name"]] != c["role"]})
    if conflicts:
        print(f"  NOTE: {len(conflicts)} name(s) appear with >1 role; first-seen role kept: {conflicts[:10]}")

    # ── insert_sets ──────────────────────────────────────────────────────────
    is_id = {}
    for name in SUBSET_ORDER:
        m = SUBSET_META.get(name, {})
        db.execute(
            "INSERT INTO insert_sets (set_id,name,is_autograph,is_base,is_relic,is_booklet,print_run,notes) "
            "VALUES (?,?,?,?,?,?,?,?)",
            (SET_ID, name, m.get("is_autograph", 0), m.get("is_base", 0),
             m.get("is_relic", 0), m.get("is_booklet", 0), m.get("print_run"), m.get("notes")))
        is_id[name] = db.execute("SELECT last_insert_rowid()").fetchone()[0]

    # ── parallels (from odds parallel lines) ─────────────────────────────────
    par_count = 0
    for o in odds:
        if not o.get("parallel"):
            continue
        pname = o["parallel"]
        pr = o.get("print_run")
        if pname in SKETCH_VERSION_PARALLELS:
            pr = 1  # ruling D
        for sub in o["subsets"]:
            note = "unnumbered" if (sub == "Characters" and pname == "Blue") else None  # ruling G
            db.execute(
                "INSERT INTO parallels (insert_set_id,name,print_run,exclusivity,note) VALUES (?,?,?,?,?)",
                (is_id[sub], pname, pr, "Hobby", note))
            par_count += 1

    # ── appearances + co-player links (Model B: one appearance per row) ──────
    MIDDOT = "·"  # "·", matches 885 " · " append convention
    def make_tag(c):
        tag = c.get("subset_tag")
        relic = c.get("relic")
        if relic and tag:   return f"{tag} {MIDDOT} {relic}"   # ruling C: relic-auto
        if relic:           return relic                        # ruling C: plain relic
        return tag                                              # "as {Character}" or None

    app_id = {}  # (subset, card_number, name) -> appearance id
    for c in cards:
        pid = get_or_create(c["name"], role_of[c["name"]])
        team = "Dark Lord" if c["card_number"] == "MAUL-23" else None  # split_by_team carve hook
        db.execute(
            "INSERT INTO player_appearances (player_id,insert_set_id,card_number,is_rookie,subset_tag,team) "
            "VALUES (?,?,?,0,?,?)",
            (pid, is_id[c["subset"]], str(c["card_number"]), make_tag(c), team))
        aid = db.execute("SELECT last_insert_rowid()").fetchone()[0]
        app_id[(c["subset"], c["card_number"], c["name"])] = aid

    links = 0
    for c in cards:
        if not c.get("co_players"):
            continue
        aid = app_id[(c["subset"], c["card_number"], c["name"])]
        for co in c["co_players"]:
            co_pid = get_or_create(co, role_of.get(co, "celebrity"))
            db.execute("INSERT INTO appearance_co_players (appearance_id,co_player_id) VALUES (?,?)", (aid, co_pid))
            links += 1

    # ── pack_odds (nested under hobby) ───────────────────────────────────────
    hobby = {}
    for o in odds:
        val = str(o["hobby"]).replace(",", "")
        for sub in o["subsets"]:
            key = f"{sub} {o['parallel']}" if o.get("parallel") else sub
            hobby[key] = val
    db.execute("UPDATE sets SET pack_odds = ? WHERE id = ?", (json.dumps({"hobby": hobby}), SET_ID))

    db.commit()
except Exception:
    db.rollback()
    raise

# ── Summary ──────────────────────────────────────────────────────────────────
n_players = db.execute("SELECT COUNT(*) FROM players WHERE set_id=?", (SET_ID,)).fetchone()[0]
n_app = db.execute("SELECT COUNT(*) FROM player_appearances pa JOIN insert_sets i ON i.id=pa.insert_set_id WHERE i.set_id=?", (SET_ID,)).fetchone()[0]
n_sub = db.execute("SELECT COUNT(*) FROM insert_sets WHERE set_id=?", (SET_ID,)).fetchone()[0]
n_par = db.execute("SELECT COUNT(*) FROM parallels p JOIN insert_sets i ON i.id=p.insert_set_id WHERE i.set_id=?", (SET_ID,)).fetchone()[0]
n_link = db.execute("SELECT COUNT(*) FROM appearance_co_players cp JOIN player_appearances pa ON pa.id=cp.appearance_id JOIN insert_sets i ON i.id=pa.insert_set_id WHERE i.set_id=?", (SET_ID,)).fetchone()[0]
by_role = db.execute("SELECT subject_role, COUNT(*) FROM players WHERE set_id=? GROUP BY subject_role", (SET_ID,)).fetchall()
print(f"\nSet {SET_ID}: subsets={n_sub} players={n_players} appearances={n_app} parallels={n_par} co_links={n_link} odds_keys={len(hobby)}")
print("  players by role:", dict(by_role))
db.close()
print("Done.")
