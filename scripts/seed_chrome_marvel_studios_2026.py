"""
Seed: 2026 Topps Chrome Marvel Studios (new set) — 878 cards, 32 subsets,
939 appearances, 178 co-player links, 121 parallels, four-format pack_odds.

Sources: scratchpad/mvsc.jsonl (878 card rows) + scratchpad/mvscodds.jsonl
(151 odds lines). Precedent 885 (Chrome Star Wars) for storage; property in
`team` (Disney 846 precedent). Rulings a-h confirmed by Tyler.

One transaction. Run post-seed.ts then migrate-to-turso.ts --set after.
"""
import sqlite3, os, json, re, unicodedata

D = os.path.dirname(__file__)
DB = os.path.join(D, "..", "the-c-list.db")
MVSC = os.path.join(D, "..", "scratchpad", "mvsc.jsonl")
ODDS = os.path.join(D, "..", "scratchpad", "mvscodds.jsonl")

SET_NAME = "2026 Topps Chrome Marvel Studios"
SET_SLUG = "2026-topps-chrome-marvel-studios"

# subset -> (is_base, is_autograph, is_relic, is_booklet, print_run)
SUBSETS = [
    ("Base", 1, 0, 0, 0, None),
    ("Road to Doomsday", 0, 0, 0, 0, None),
    ("Doom Mask Shadowbox", 0, 0, 1, 0, None),
    ("Doom Packs", 0, 0, 0, 0, None),
    ("Celestial Arrival", 0, 0, 0, 0, None),
    ("Reflections", 0, 0, 0, 0, None),
    ("Marvel Murals", 0, 0, 0, 0, None),
    ("The Punisher: One Last Kill", 0, 0, 0, 0, None),
    ("Daredevil Born Again Season 2", 0, 0, 0, 0, None),
    ("Wonder Man", 0, 0, 0, 0, None),
    ("Marvel Zombies", 0, 0, 0, 0, None),
    ("X-Men 97 Season 2 SP", 0, 0, 0, 0, None),
    ("X-Men 97 Season 2 SSP", 0, 0, 0, 0, None),
    ("On Your Left", 0, 0, 0, 0, None),
    ("Shield-Tek", 0, 0, 0, 0, None),
    ("Single Autographs", 0, 1, 0, 0, None),
    ("Base Set Autograph Parallel", 0, 1, 0, 0, None),
    ("Dual Autographs", 0, 1, 0, 0, None),
    ("Trio Autographs", 0, 1, 0, 0, None),
    ("Quad Autographs", 0, 1, 0, 1, None),
    ("Daredevil Born Again Season 2 Autograph Parallel", 0, 1, 0, 0, None),
    ("Wonder Man Autograph Parallel", 0, 1, 0, 0, None),
    ("Marvel Zombies Autograph Parallel", 0, 1, 0, 0, None),
    ("X-Men 97 Season 2 SP Autograph Parallel", 0, 1, 0, 0, None),
    ("X-Men 97 Season 2 SSP Autograph Parallel", 0, 1, 0, 0, None),
    ("Doom Packs Autograph Parallel", 0, 1, 0, 0, None),
    ("The Punisher: One Last Kill Autograph Parallel", 0, 1, 0, 0, None),
    ("Shield-Tek Autograph Parallel", 0, 1, 0, 0, None),
    ("Power Cosmic On-Card Autographs", 0, 1, 0, 0, None),
    ("Actors Notes Dual On-Card Autographs", 0, 1, 0, 0, 1),
    ("Doom Sketch Cards", 0, 0, 0, 0, 1),
    ("Sketch Cards", 0, 0, 0, 0, 1),
]
AUTO_SUBSETS = {n for n, b, a, r, bk, pr in SUBSETS if a}

# formats per subset (standing rule); absent -> NULL
FORMATS = {
    "Road to Doomsday": ["hobby", "value_blaster"],
    "Daredevil Born Again Season 2": ["hobby", "value_blaster"],
    "Wonder Man": ["hobby", "value_blaster"],
    "Reflections": ["hobby", "delight"],
    "The Punisher: One Last Kill": ["hobby"],
    "The Punisher: One Last Kill Autograph Parallel": ["hobby"],
    "Actors Notes Dual On-Card Autographs": ["hobby"],
    "Doom Packs": ["doom_pack"],
    "Doom Packs Autograph Parallel": ["doom_pack"],
    "Doom Sketch Cards": ["doom_pack"],
}

BOX_CONFIG = {
    "hobby": {"cards_per_pack": 8, "packs_per_box": 10, "boxes_per_case": 8},
    "delight": {"cards_per_pack": None, "packs_per_box": None, "boxes_per_case": None,
                "notes": "Configuration TBA."},
    "value_blaster": {"cards_per_pack": 8, "packs_per_box": 4, "boxes_per_case": None,
                      "notes": "4 RayWave Refractor parallels per box."},
}
FMT_ORDER = ["hobby", "delight", "value_blaster", "doom_pack"]


def slugify(t):
    s = unicodedata.normalize("NFKD", t).encode("ascii", "ignore").decode("ascii").lower().strip()
    s = re.sub(r"[^\w\s-]", "", s)
    s = re.sub(r"[\s_]+", "-", s)
    return re.sub(r"-+", "-", s).strip("-")


def subset_tag(is_auto, character, alter_ego, debut):
    if is_auto:
        if not character:
            return None
        return f"as {character}" + (" · Debut" if debut else "")
    # non-autograph character card
    if debut and alter_ego:
        return f"Debut · {alter_ego}"
    if debut:
        return "Debut"
    if alter_ego:
        return alter_ego
    return None


def main():
    cards = [json.loads(l) for l in open(MVSC) if l.strip()]
    odds = [json.loads(l) for l in open(ODDS) if l.strip()]
    assert len(cards) == 878, len(cards)
    assert len(odds) == 151, len(odds)

    db = sqlite3.connect(DB)
    db.execute("PRAGMA foreign_keys=ON")
    if db.execute("SELECT id FROM sets WHERE slug=? OR name=?", (SET_SLUG, SET_NAME)).fetchone():
        raise SystemExit("Set already exists — aborting (expected INSERT).")

    # role per subject (primary rows win; co-only -> celebrity)
    role_by_subject = {}
    for c in cards:
        role_by_subject.setdefault(c["subject"], c["role"])
    for c in cards:
        for x in c.get("co_players", []):
            role_by_subject.setdefault(x["subject"], "celebrity")

    try:
        cur = db.execute(
            """INSERT INTO sets (name, sport, season, league, tier, slug, is_visible,
                   sample_image_url, release_date, box_config, pack_odds, topps_url,
                   related_links, created_at)
               VALUES (?, 'Entertainment', '2026', 'Marvel', 'Chrome', ?, 1, ?, '2026-12-23', ?, ?, NULL, NULL, ?)""",
            (SET_NAME, SET_SLUG, f"/sets/{SET_SLUG}.jpg", json.dumps(BOX_CONFIG),
             None, "2026-11-28T12:00:00Z"))
        set_id = cur.lastrowid

        # pack_odds (four formats), keys = subset or "<subset> <parallel>"
        pack = {f: {} for f in FMT_ORDER}
        for o in odds:
            key = o["subset"] if o["parallel"] is None else f"{o['subset']} {o['parallel']}"
            for f in FMT_ORDER:
                v = o["odds"].get(f)
                if v is not None:
                    assert key not in pack[f], f"dup odds key {f} {key}"
                    pack[f][key] = v
        pack = {f: d for f, d in pack.items() if d}  # keep all four (all non-empty here)
        db.execute("UPDATE sets SET pack_odds=? WHERE id=?", (json.dumps(pack), set_id))

        # subsets
        is_ids = {}
        for name, b, a, r, bk, pr in SUBSETS:
            is_ids[name] = db.execute(
                """INSERT INTO insert_sets (set_id, name, is_base, is_autograph, is_relic, is_booklet, print_run)
                   VALUES (?,?,?,?,?,?,?)""", (set_id, name, b, a, r, bk, pr)).lastrowid

        # players (get-or-create per name)
        slug_used, pid_by_name = set(), {}

        def goc(name):
            name = name.strip()
            if name in pid_by_name:
                return pid_by_name[name]
            base = slugify(name) or "subject"
            s, i = base, 2
            while s in slug_used:
                s = f"{base}-{i}"; i += 1
            slug_used.add(s)
            pid = db.execute(
                """INSERT INTO players (set_id, name, slug, unique_cards, total_print_run,
                       one_of_ones, insert_set_count, subject_role)
                   VALUES (?,?,?,0,0,0,0,?)""",
                (set_id, name, s, role_by_subject[name])).lastrowid
            pid_by_name[name] = pid
            return pid

        # appearances + co-player links
        napp = nlink = 0
        for c in cards:
            isid = is_ids[c["subset"]]
            is_auto = c["subset"] in AUTO_SUBSETS
            fmts = FORMATS.get(c["subset"])
            fmts_json = json.dumps(fmts) if fmts else None
            cn = str(c["card_number"])

            # signer list: primary + co_players (each with own character/property/debut)
            signers = [{"subject": c["subject"], "character": c.get("character"),
                        "property": c.get("property"), "alter_ego": c.get("alter_ego"),
                        "debut": c.get("debut")}]
            for x in c.get("co_players", []):
                signers.append({"subject": x["subject"], "character": x.get("character"),
                                "property": x.get("property"), "alter_ego": x.get("alter_ego"),
                                "debut": x.get("debut")})

            app_ids = []
            for sg in signers:
                pid = goc(sg["subject"])
                tag = subset_tag(is_auto, sg.get("character"), sg.get("alter_ego"), sg.get("debut"))
                team = sg.get("property")
                team = team.strip() if isinstance(team, str) and team.strip() else None
                aid = db.execute(
                    """INSERT INTO player_appearances (player_id, insert_set_id, card_number, is_rookie, subset_tag, team, formats)
                       VALUES (?,?,?,0,?,?,?)""",
                    (pid, isid, cn, tag, team, fmts_json)).lastrowid
                app_ids.append((aid, pid))
                napp += 1

            # links: each appearance -> every other signer's player_id
            for ai, (aid, pid) in enumerate(app_ids):
                for aj, (aid2, pid2) in enumerate(app_ids):
                    if ai != aj:
                        db.execute("INSERT INTO appearance_co_players (appearance_id, co_player_id) VALUES (?,?)",
                                   (aid, pid2))
                        nlink += 1

        # parallels
        npar = 0
        for o in odds:
            if o["parallel"] is None:
                continue
            db.execute(
                """INSERT INTO parallels (insert_set_id, name, print_run, exclusivity, note)
                   VALUES (?,?,?,?,?)""",
                (is_ids[o["subset"]], o["parallel"], o.get("print_run"),
                 o.get("exclusivity"), o.get("note")))
            npar += 1

        db.commit()
        np = db.execute("SELECT COUNT(*) FROM players WHERE set_id=?", (set_id,)).fetchone()[0]
        print(f"set id {set_id}: subsets={len(is_ids)} players={np} appearances={napp} links={nlink} parallels={npar}")
        print(f"pack_odds formats: { {f: len(d) for f, d in pack.items()} }")
    except Exception:
        db.rollback(); raise
    finally:
        db.close()


if __name__ == "__main__":
    main()
