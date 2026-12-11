"""
Seed: 2026 Topps Chrome Update Series Baseball (set) — checklist, parallels,
six-format odds, box config.

Sources (scratchpad/, loaded from disk):
  cu.jsonl    — 1,594 card rows {subset, card_number, subject, team, rookie?,
                role?, co_players?:[{subject, team, rookie?}]}
  cuodds.jsonl— 440 odds lines  {subset, parallel|null, print_run|subset_print_run,
                odds:{...six formats...}, sheet_line, exclusive?, sheet_only?, no_checklist?}

Rulings applied (Phase 0 GO, 2026-12-11):
  1  Jumbo key `jumbo`; Value Blaster `value_blaster`.
  2  FDI autos_per_box 3 + notes text.
  3  `Rookie Lava Lamp Autographs`; Seymour/Devanney as printed.
  4  Retail Rookie Autographs: zero-card auto subset, note "Checklist not yet published."
  5  Base X-Fractor + four Signature Style Printing Plates created from the sheet.
  6  Rookie flags as in the file.
  7  Chipper Jones Jr. -> Chipper Jones.
  8/10  Athlete merges handled in data/athlete-review-queue.csv (build-athletes);
        this set seeds under the canonical names: C.J. Kayfus, C.J. Stubbs,
        T.J. Rumfield, Vladimir Guerrero.
  9  Luis García Jr. -> stored 847132 (exact name match). Jack Anderson: one new
     athlete carrying both the Twins base and Red Sox Debut Patch cards.
 11  Exclusivity stored as a format-label-prefixed string; "Retail" as-is.
 12  Parallel renames to 863's stored forms (Superfractor, Frozenfractor, Raywave,
     Red White and Blue); odds keys use the stored names.

Run post-seed.ts then migrate-to-turso.ts --set 2026-topps-chrome-update-series-baseball.
Usage: python3 scripts/seed_cu_2026.py
"""
import sqlite3, os, json, re, unicodedata, collections

HERE = os.path.dirname(__file__)
DB_PATH = os.path.join(HERE, "..", "the-c-list.db")
CU = os.path.join(HERE, "..", "scratchpad", "cu.jsonl")
ODDS = os.path.join(HERE, "..", "scratchpad", "cuodds.jsonl")

SET_NAME = "2026 Topps Chrome Update Series Baseball"
SET_SLUG = "2026-topps-chrome-update-series-baseball"
TOPPS_URL = "https://www.topps.com/pages/topps-chrome-baseball-update-series"
RELEASE = "2026-12-10"
RELATED_LINKS = json.dumps([
    {"url": "https://www.checklistinsider.com/2026-topps-chrome-update-series-baseball",
     "source": "Checklist Insider", "title": "2026 Topps Chrome Update Series Baseball guide",
     "description": "Checklist Insider's product guide."},
    {"url": "https://ripped.topps.com/2026-topps-chrome-update-series-baseball-top-rdpa-cards",
     "source": "Topps Ripped", "title": "Top Rookie Debut Patch Autograph cards",
     "description": "Topps' look at the leading Rookie Debut Patch Autographs in this release."},
])

FORMATS_ORDER = ["hobby", "jumbo", "delight", "mega", "value_blaster", "fdi"]
ALL_SIX = set(FORMATS_ORDER)

BOX_CONFIG = json.dumps({
    "hobby": {"cards_per_pack": 4, "packs_per_box": 20, "boxes_per_case": 12, "autos_per_box": 1},
    "jumbo": {"cards_per_pack": 11, "packs_per_box": 12, "boxes_per_case": 8, "autos_per_box": 2},
    "fdi": {"cards_per_pack": 11, "packs_per_box": 12, "autos_per_box": 3,
            "notes": "1 FDI Molten Mercury autograph (/20), 2 additional autographs and 2 FDI Molten Mercury parallels (/13) per box."},
    "delight": {"cards_per_pack": 12, "packs_per_box": 1, "boxes_per_case": 6, "autos_per_box": 2},
    "mega": {"cards_per_pack": 7, "packs_per_box": 6, "boxes_per_case": 20, "notes": "42 cards per box."},
    "value_blaster": {"cards_per_pack": 4, "packs_per_box": 7, "notes": "28 cards per box."},
})

# Subset display order (base + variations, inserts, autographs, Retail last).
SUBSET_ORDER = [
    "Base", "All Star Game Super Short Prints", "Alter Ego Super Heroes", "Autumn Ascensions",
    "Base Card CupFractor Variation", "Celebracion", "Chromatic Cornerstones", "Clutch Gene",
    "Diamond Impact", "Diamond Moments", "Glass Canvas", "Helix", "Image Variation", "Locked In",
    "Major League Minis", "Mickey and Friends Away Jersey", "Paradox", "Past to Present",
    "Perspectives", "Base Card Lightboard Logo Variation", "Radiating Rookies", "Rivalries Away",
    "Rivalries Home", "Rookie Super Short Prints", "Shadow Etch", "Topps Chrome Expose", "Vibin",
    "Wild Style", "Wrecking Crew",
    "1991 Topps Chrome Autographs", "Topps Chrome Autographs", "Chrome Legend Autographs",
    "Rookie Autographs", "Rookie Lava Lamp Autographs", "Rookie Debut Autographs",
    "Autumn Ascension Autographs", "Chrome Update Retail Autographs", "Chrome Update Series Autographs",
    "Chromeography", "CupFractor Autograph Variation", "Dual Autographs", "Radiating Rookies Autographs",
    "Signature Style", "Triple Autographs", "MLB Debut Patch Autographs",
    "Retail Rookie Autographs",
]
IS_BASE = {"Base", "All Star Game Super Short Prints", "Base Card CupFractor Variation",
           "Image Variation", "Base Card Lightboard Logo Variation", "Rookie Super Short Prints"}
IS_AUTO = {"1991 Topps Chrome Autographs", "Topps Chrome Autographs", "Chrome Legend Autographs",
           "Rookie Autographs", "Rookie Lava Lamp Autographs", "Rookie Debut Autographs",
           "Autumn Ascension Autographs", "Chrome Update Retail Autographs",
           "Chrome Update Series Autographs", "Chromeography", "CupFractor Autograph Variation",
           "Dual Autographs", "Radiating Rookies Autographs", "Signature Style", "Triple Autographs",
           "MLB Debut Patch Autographs", "Retail Rookie Autographs"}
IS_RELIC = {"MLB Debut Patch Autographs"}
SUBSET_PRINT_RUN = {"CupFractor Autograph Variation": 50, "Dual Autographs": 25,
                    "Triple Autographs": 25, "MLB Debut Patch Autographs": 1}
SUBSET_NOTE = {"MLB Debut Patch Autographs": "Redemption cards.",
               "Retail Rookie Autographs": "Checklist not yet published."}
# Everything not numbered and not special gets "unnumbered"; the 4 numbered + Retail override.
NO_UNNUMBERED_NOTE = set(SUBSET_PRINT_RUN) | {"Retail Rookie Autographs"}

# cu-file spelling -> stored canonical athlete name (accent folds + merges + Topps error).
NAME_FOLD = {
    "Blas Castaño": "Blas Castano",
    "Bradgley Rodriguez": "Bradgley Rodríguez",
    "Edgar Martinez": "Edgar Martínez",
    "Pedro Martinez": "Pedro Martínez",
    "Randy Rodríguez": "Randy Rodriguez",
    "Tony Perez": "Tony Pérez",
    "Chipper Jones Jr.": "Chipper Jones",       # ruling 7 (Topps error)
    "CJ Kayfus": "C.J. Kayfus",                 # ruling 10 (merge canonical)
    "CJ Stubbs": "C.J. Stubbs",
    "TJ Rumfield": "T.J. Rumfield",
}
CHARACTERS = {"Goofy", "Mickey Mouse", "Donald Duck"}

# cu parallel display name -> 863 stored form (ruling 12). Everything else kept as-is.
RENAME = {
    "SuperFractor": "Superfractor",
    "FrozenFractor": "Frozenfractor",
    "Red, White & Blue Refractor": "Red White and Blue Refractor",
    "RayWave Refractor": "Raywave Refractor",
    "Aqua RayWave Refractor": "Aqua Raywave Refractor",
    "Black RayWave Refractor": "Black Raywave Refractor",
    "Blue RayWave Refractor": "Blue Raywave Refractor",
    "Gold RayWave Refractor": "Gold Raywave Refractor",
    "Green RayWave Refractor": "Green Raywave Refractor",
    "Orange RayWave Refractor": "Orange Raywave Refractor",
    "Purple RayWave Refractor": "Purple Raywave Refractor",
    "Red RayWave Refractor": "Red Raywave Refractor",
}
# cu odds `exclusive` heading -> stored exclusivity string (format-label prefixed; "Retail" as-is).
EXCL_MAP = {
    "Hobby": "Hobby", "Hobby SKUs": "Hobby", "Value Blaster": "Value Blaster",
    "Breaker Delight": "Breaker Delight", "Jumbo/FDI": "Jumbo/First Day Issue",
    "FDI": "First Day Issue", "Mega": "Mega", "Retail": "Retail",
}


def canon(name):
    return unicodedata.normalize("NFC", name.strip())


def slugify(t):
    s = unicodedata.normalize("NFKD", t).encode("ascii", "ignore").decode("ascii").lower().strip()
    s = re.sub(r"[^\w\s-]", "", s)
    s = re.sub(r"[\s_]+", "-", s)
    return re.sub(r"-+", "-", s).strip("-")


def fold(name):
    return NAME_FOLD.get(name, name)


def main():
    cards = [json.loads(l) for l in open(CU) if l.strip()]
    odds = [json.loads(l) for l in open(ODDS) if l.strip()]
    assert len(cards) == 1594, f"cu rows {len(cards)}"
    assert len(odds) == 440, f"odds lines {len(odds)}"

    # subset -> formats (ordered) where its bare odds line has a figure; None if no
    # bare line or all six (= no restriction).
    bare_formats = {}
    for r in odds:
        if r.get("parallel") is None:
            bare_formats[r["subset"]] = set(r["odds"].keys())

    def subset_formats(sub):
        fs = bare_formats.get(sub)
        if not fs or fs == ALL_SIX:
            return None
        return json.dumps([f for f in FORMATS_ORDER if f in fs])

    db = sqlite3.connect(DB_PATH)
    db.execute("PRAGMA journal_mode=WAL")
    db.execute("PRAGMA foreign_keys=ON")
    if db.execute("SELECT id FROM sets WHERE name=? OR slug=?", (SET_NAME, SET_SLUG)).fetchone():
        raise SystemExit(f"Set '{SET_NAME}' already exists — aborting.")

    # ── pack_odds (nested, six formats; parallel keys use stored names) ──
    pack_odds = {f: {} for f in FORMATS_ORDER}
    for r in odds:
        if r.get("parallel") is None:
            key = r["subset"]
        else:
            key = f"{r['subset']} {RENAME.get(r['parallel'], r['parallel'])}"
        for f, v in r["odds"].items():
            pack_odds[f][key] = v

    try:
        cur = db.execute(
            """INSERT INTO sets (name, sport, season, league, tier, slug, is_visible,
                   sample_image_url, release_date, box_config, pack_odds, topps_url,
                   related_links, created_at)
               VALUES (?, 'Baseball', '2026', 'MLB', 'Chrome', ?, 1, ?, ?, ?, ?, ?, ?, ?)""",
            (SET_NAME, SET_SLUG, f"/sets/{SET_SLUG}.jpg", RELEASE, BOX_CONFIG,
             json.dumps(pack_odds), TOPPS_URL, RELATED_LINKS, "2026-12-11T12:00:00Z"))
        set_id = cur.lastrowid
        print(f"Created set id {set_id}")

        # roles: character for the 3 Disney subjects, athlete otherwise
        role_of = {}
        for r in cards:
            for subj, role in [(r["subject"], r.get("role"))] + [(c["subject"], c.get("role")) for c in r.get("co_players", [])]:
                fn = fold(subj)
                role_of[fn] = "character" if (role == "character" or subj in CHARACTERS) else role_of.get(fn, "athlete")

        slug_cache = {}

        def goc(name):
            name = canon(fold(name))
            row = db.execute("SELECT id FROM players WHERE set_id=? AND name=?", (set_id, name)).fetchone()
            if row:
                return row[0]
            base = slugify(name) or "player"
            c, i = base, 2
            while c in slug_cache:
                c = f"{base}-{i}"; i += 1
            slug_cache[c] = True
            return db.execute(
                """INSERT INTO players (set_id, name, slug, unique_cards, total_print_run,
                       one_of_ones, insert_set_count, subject_role)
                   VALUES (?, ?, ?, 0, 0, 0, 0, ?)""",
                (set_id, name, c, role_of.get(name, "athlete"))).lastrowid

        # ── insert_sets ──
        is_ids = {}
        for sub in SUBSET_ORDER:
            note = SUBSET_NOTE.get(sub, None if sub in NO_UNNUMBERED_NOTE else "unnumbered")
            is_ids[sub] = db.execute(
                """INSERT INTO insert_sets (set_id, name, is_base, is_autograph, is_relic,
                       is_booklet, print_run, notes) VALUES (?, ?, ?, ?, ?, 0, ?, ?)""",
                (set_id, sub, 1 if sub in IS_BASE else 0, 1 if sub in IS_AUTO else 0,
                 1 if sub in IS_RELIC else 0, SUBSET_PRINT_RUN.get(sub), note)).lastrowid
        print(f"Created {len(is_ids)} subsets")

        # ── appearances (primary + co-players share the card_number) + co-links ──
        group = collections.defaultdict(list)  # (insert_set_id, card_number) -> [(app_id, player_id)]
        for r in cards:
            isid = is_ids[r["subset"]]
            fmts = subset_formats(r["subset"])
            subjects = [(r["subject"], r.get("team"), r.get("rookie"))] + \
                       [(c["subject"], c.get("team"), c.get("rookie")) for c in r.get("co_players", [])]
            for subj, team, rk in subjects:
                pid = goc(subj)
                aid = db.execute(
                    """INSERT INTO player_appearances
                           (player_id, insert_set_id, card_number, is_rookie, team, formats)
                       VALUES (?, ?, ?, ?, ?, ?)""",
                    (pid, isid, r["card_number"], 1 if rk else 0, team, fmts)).lastrowid
                group[(isid, r["card_number"])].append((aid, pid))
        # clique links per multi-subject card
        n_links = 0
        for members in group.values():
            if len(members) < 2:
                continue
            for i, (aid, _pid) in enumerate(members):
                for j, (_aid2, pid2) in enumerate(members):
                    if i != j:
                        db.execute("INSERT INTO appearance_co_players (appearance_id, co_player_id) VALUES (?, ?)", (aid, pid2))
                        n_links += 1

        # ── parallels (398) ──
        for r in odds:
            if r.get("parallel") is None:
                continue
            sub = r["subset"]
            pname = RENAME.get(r["parallel"], r["parallel"])
            pr = r.get("print_run")
            excl = EXCL_MAP.get(r.get("exclusive")) if r.get("exclusive") else None
            if sub == "Base" and r["parallel"] == "FrozenFractor":
                note = "Numbered -5/0."
            elif pr is None:
                note = "print run not published" if sub == "Retail Rookie Autographs" else "unnumbered"
            else:
                note = None
            db.execute(
                "INSERT INTO parallels (insert_set_id, name, print_run, exclusivity, note) VALUES (?, ?, ?, ?, ?)",
                (is_ids[sub], pname, pr, excl, note))

        # ── gates (run inside the transaction; commit only if they all pass) ──
        def q1(sql, *a):
            return db.execute(sql, a).fetchone()[0]

        n_sub = q1("SELECT COUNT(*) FROM insert_sets WHERE set_id=?", set_id)
        n_base = q1("SELECT COUNT(*) FROM insert_sets WHERE set_id=? AND is_base=1", set_id)
        n_auto = q1("SELECT COUNT(*) FROM insert_sets WHERE set_id=? AND is_autograph=1", set_id)
        n_relic = q1("SELECT COUNT(*) FROM insert_sets WHERE set_id=? AND is_relic=1", set_id)
        n_bk = q1("SELECT COUNT(*) FROM insert_sets WHERE set_id=? AND is_booklet=1", set_id)
        n_prset = q1("SELECT COUNT(*) FROM insert_sets WHERE set_id=? AND print_run IS NOT NULL", set_id)
        pr_vals = sorted(x[0] for x in db.execute("SELECT print_run FROM insert_sets WHERE set_id=? AND print_run IS NOT NULL", (set_id,)))
        n_app = q1("SELECT COUNT(*) FROM player_appearances pa JOIN insert_sets i ON i.id=pa.insert_set_id WHERE i.set_id=?", set_id)
        n_cards = q1("SELECT COUNT(*) FROM (SELECT DISTINCT pa.insert_set_id, pa.card_number FROM player_appearances pa JOIN insert_sets i ON i.id=pa.insert_set_id WHERE i.set_id=?)", set_id)
        n_players = q1("SELECT COUNT(*) FROM players WHERE set_id=?", set_id)
        n_char = q1("SELECT COUNT(*) FROM players WHERE set_id=? AND subject_role='character'", set_id)
        n_rookie = q1("SELECT COUNT(*) FROM player_appearances pa JOIN insert_sets i ON i.id=pa.insert_set_id WHERE i.set_id=? AND pa.is_rookie=1", set_id)
        n_par = q1("SELECT COUNT(*) FROM parallels p JOIN insert_sets i ON i.id=p.insert_set_id WHERE i.set_id=?", set_id)
        n_par_base = q1("SELECT COUNT(*) FROM parallels p JOIN insert_sets i ON i.id=p.insert_set_id WHERE i.set_id=? AND i.name='Base'", set_id)
        n_par_null = q1("SELECT COUNT(*) FROM parallels p JOIN insert_sets i ON i.id=p.insert_set_id WHERE i.set_id=? AND p.print_run IS NULL", set_id)
        n_par_one = q1("SELECT COUNT(*) FROM parallels p JOIN insert_sets i ON i.id=p.insert_set_id WHERE i.set_id=? AND p.print_run=1", set_id)
        po = json.loads(q1("SELECT pack_odds FROM sets WHERE id=?", set_id))
        folded_names = {canon(fold(s)) for r in cards for s in [r["subject"]] + [c["subject"] for c in r.get("co_players", [])]}

        print(f"subsets={n_sub} (base={n_base} auto={n_auto} relic={n_relic} booklet={n_bk}) print_run_set={n_prset} vals={pr_vals}")
        print(f"appearances={n_app} distinct_cards={n_cards} players={n_players} (char={n_char}) rookie_app={n_rookie} co_links={n_links}")
        print(f"parallels={n_par} (base={n_par_base} null={n_par_null} one={n_par_one})")
        print(f"pack_odds per-format: " + ", ".join(f"{f}={len(po[f])}" for f in FORMATS_ORDER))

        assert (n_sub, n_base, n_auto, n_relic, n_bk) == (46, 6, 17, 1, 0), "subset-flag gate"
        assert n_prset == 4 and pr_vals == [1, 25, 25, 50], f"subset print_run gate: {pr_vals}"
        assert n_app == 1687, f"appearances gate: {n_app}"
        assert n_cards == 1594, f"distinct-cards gate: {n_cards}"
        assert n_players == len(folded_names), f"players gate: {n_players} vs folded {len(folded_names)}"
        assert n_char == 3, f"character gate: {n_char}"
        assert n_rookie == 864, f"rookie gate: {n_rookie}"
        assert n_links == 226, f"co-link gate: {n_links}"
        assert (n_par, n_par_base, n_par_null, n_par_one) == (398, 63, 32, 83), "parallel gate"
        assert {f: len(po[f]) for f in FORMATS_ORDER} == {"hobby": 267, "jumbo": 274, "delight": 289, "mega": 329, "value_blaster": 332, "fdi": 276}, "pack_odds key-count gate"

        # ── spot-checks ──
        def card(sub, cn):
            return db.execute(
                """SELECT p.name, pa.team, pa.is_rookie, p.subject_role FROM player_appearances pa
                   JOIN players p ON p.id=pa.player_id JOIN insert_sets i ON i.id=pa.insert_set_id
                   WHERE i.set_id=? AND i.name=? AND pa.card_number=? ORDER BY pa.id""", (set_id, sub, cn)).fetchall()
        def names(sub, cn):
            return {r[0] for r in card(sub, cn)}

        assert card("Base", "USC1")[0][:3] == ("Munetaka Murakami", "Chicago White Sox", 1), card("Base", "USC1")
        assert card("Base", "USC200")[0][:3] == ("Konnor Griffin", "Pittsburgh Pirates", 1), card("Base", "USC200")
        assert card("Base", "USC73")[0][:2] == ("Mike Trout", "Angels"), card("Base", "USC73")
        assert card("Base", "USC198")[0][:2] == ("Tarik Skubal", "Los Angeles Dodgers"), card("Base", "USC198")
        assert card("1991 Topps Chrome Autographs", "91CUA-TS")[0][:2] == ("Tarik Skubal", "Detroit Tigers"), "91CUA-TS"
        assert ("Roman Anthony" in names("Base Card CupFractor Variation", "189")), names("Base Card CupFractor Variation", "189")
        mm = card("Mickey and Friends Away Jersey", "MLBA-41")
        assert mm and mm[0][0] == "Mickey Mouse" and mm[0][1] == "Cleveland Guardians" and mm[0][3] == "character", mm
        assert names("Past to Present", "PTP-26") == {"Kevin McGonigle", "Alan Trammell"}, names("Past to Present", "PTP-26")
        ptp26 = {r[0]: r[2] for r in card("Past to Present", "PTP-26")}
        assert ptp26["Kevin McGonigle"] == 1 and ptp26["Alan Trammell"] == 0, ptp26
        assert names("Dual Autographs", "DA-IM") == {"Munetaka Murakami", "Ichiro"}, names("Dual Autographs", "DA-IM")
        daim = {r[0]: r[2] for r in card("Dual Autographs", "DA-IM")}
        assert daim["Munetaka Murakami"] == 1 and daim["Ichiro"] == 0, daim
        assert names("Dual Autographs", "DA-FG") == {"George Foster", "Ken Griffey"}, names("Dual Autographs", "DA-FG")
        assert names("Triple Autographs", "TA-JMA") == {"Chipper Jones", "Ronald Acuña Jr.", "Greg Maddux"}, names("Triple Autographs", "TA-JMA")
        assert all(r[2] == 0 for r in card("Triple Autographs", "TA-JRP") if r[0] == "Derek Jeter"), "TA-JRP Jeter not rookie"
        assert all(r[2] == 0 for r in card("Diamond Moments", "DM-55") if r[0] == "Derek Jeter"), "DM-55 Jeter not rookie"
        assert names("Past to Present", "PTP-31") == {"José Ramírez", "Jim Thome"}, names("Past to Present", "PTP-31")
        assert card("MLB Debut Patch Autographs", "RDPA-KM")[0][:3] == ("Kevin McGonigle", "Detroit Tigers", 1), "RDPA-KM"
        assert names("MLB Debut Patch Autographs", "RDPA-CS") == {"C.J. Stubbs"}, names("MLB Debut Patch Autographs", "RDPA-CS")
        assert card("1991 Topps Chrome Autographs", "91CUA-JF")[0][:2] == ("Jose Fernandez", "Arizona Diamondbacks"), "91CUA-JF"
        # folds applied
        assert not db.execute("SELECT 1 FROM players WHERE set_id=? AND name IN ('Chipper Jones Jr.','CJ Stubbs','CJ Kayfus','TJ Rumfield','Edgar Martinez')", (set_id,)).fetchone(), "fold leak"
        # Retail Rookie Autographs: zero cards, 24 parallels, note
        assert q1("SELECT COUNT(*) FROM player_appearances pa JOIN insert_sets i ON i.id=pa.insert_set_id WHERE i.set_id=? AND i.name='Retail Rookie Autographs'", set_id) == 0, "Retail has cards"
        assert q1("SELECT COUNT(*) FROM parallels p JOIN insert_sets i ON i.id=p.insert_set_id WHERE i.set_id=? AND i.name='Retail Rookie Autographs'", set_id) == 24, "Retail parallels"
        assert q1("SELECT notes FROM insert_sets WHERE set_id=? AND name='Retail Rookie Autographs'", set_id) == "Checklist not yet published.", "Retail note"
        # odds spot-checks (stored keys)
        assert po["hobby"]["Base Refractor"] == "1:3" and po["delight"]["Base Refractor"] == "3:1" and po["fdi"]["Base Refractor"] == "1:1", "Base Refractor odds"
        assert po["mega"]["Base X-Fractor"] == "1:1" and "Base X-Fractor" not in po["hobby"], "Base X-Fractor"
        assert po["hobby"]["Base Frozenfractor"] == "1:3199" and "Base Frozenfractor" not in po["mega"], "FrozenFractor"
        assert po["fdi"]["Base Molten Mercury Refractor"] == "1:6" and len([f for f in FORMATS_ORDER if "Base Molten Mercury Refractor" in po[f]]) == 1, "Molten Mercury"
        assert po["hobby"]["MLB Debut Patch Autographs"] == "1:27376" and po["delight"]["MLB Debut Patch Autographs"] == "1:895", "Debut Patch odds"
        assert po["hobby"]["Rookie Lava Lamp Autographs Red/Black Lava Lamp"] == "1:6601", "Lava Lamp odds"
        assert po["delight"]["Chrome Update Series Autographs Tie-Dye Geometric Refractor"] == "1:336", "Tie-Dye odds"
        assert po["hobby"]["Base Card CupFractor Variation Rose Gold CupFractor"] == "1:559061", "Rose Gold CupFractor"
        assert po["mega"]["Glass Canvas"] == "1:2036" and "Glass Canvas" not in po["hobby"], "Glass Canvas"
        assert po["mega"]["Retail Rookie Autographs"] == "1:224", "Retail odds"
        assert po["hobby"]["Dual Autographs"] == "1:9141", "Dual odds"
        # no bare key for the 4
        for s in ("Base", "Topps Chrome Autographs", "Chrome Legend Autographs", "Rookie Lava Lamp Autographs"):
            assert all(s not in po[f] for f in FORMATS_ORDER), f"unexpected bare key {s}"
        # FrozenFractor print_run 5 + note
        fr = db.execute("SELECT p.print_run, p.note FROM parallels p JOIN insert_sets i ON i.id=p.insert_set_id WHERE i.set_id=? AND i.name='Base' AND p.name='Frozenfractor'", (set_id,)).fetchone()
        assert fr == (5, "Numbered -5/0."), f"FrozenFractor row: {fr}"

        db.commit()
        print("ALL LOCAL GATES PASSED.")
        print(f"DONE. set id {set_id}")
    except Exception:
        db.rollback()
        raise
    finally:
        db.close()


if __name__ == "__main__":
    main()
