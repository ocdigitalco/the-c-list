"""
Seed: 2026 Topps T205 Baseball (set) — full checklist, parallels, box config.

Source:
  scratchpad/t205.jsonl — 795 rows: {subset, subject, team, seq, card_number:null,
                          rookie?, subset_tag?, role?}. No co_players.

Rulings applied (Phase 0 report + GO, 2026-12-09):
  1. card_number: store '' (empty) on all 795 rows, inserted in seq order. No
     invented numbers. Distinct physical cards are counted per the shared helper
     (numberless => one card per appearance), so each subset's card count equals
     its row count.
  2. release date 2027-01-07.
  3. parallel name "Blank Back" (PDF prints "Blank"); all 12 on Base only.
  4. manager roles kept as stored: Billy Martin athlete, Casey Stengel athlete,
     Tony La Russa coach.
  5. tier Standard (no 2025 T205; the Topps 206 family is Standard).
  6. box config per master box (hobby): 10 cards/pack, 16 packs/box, 4 boxes/case,
     autos_per_box 1. pack_odds NULL.
  7. Design Variation is a full 300-row is_base subset.
  8. The 11 non-person subjects (10 pitch types + Amundsen): role event, team NULL.
  9. Name folds to the stored canonical form (so build-athletes links, not dups):
     Jose Canseco, Edgar Martínez, Tony Pérez, Jacob deGrom.
 10. Rafael Flores Jr. -> stored "Rafael Flores" (same player: Pirates, 2026).
 11. Vladimir Guerrero Sr. links to the existing "Vladimir Guerrero Sr." row.

  Every subset: print_run NULL, note "print run not published".
  No co-player links (gate: 0).

Run post-seed.ts then migrate-to-turso.ts --set 2026-topps-t205-baseball.
Usage: python3 scripts/seed_t205_2026.py
"""
import sqlite3, os, json, re, unicodedata

DB_PATH = os.path.join(os.path.dirname(__file__), "..", "the-c-list.db")
JSONL = os.path.join(os.path.dirname(__file__), "..", "scratchpad", "t205.jsonl")

SET_NAME = "2026 Topps T205 Baseball"
SET_SLUG = "2026-topps-t205-baseball"
TOPPS_URL = "https://www.topps.com/pages/topps-t205-baseball"
RELATED_LINKS = json.dumps([{
    "url": "https://ripped.topps.com/topps-t205-baseball-product-history/",
    "source": "Topps Ripped",
    "title": "Topps T205 Baseball product history",
    "description": "Topps' history of the T205 brand.",
}])
SUBSET_NOTE_ALL = "print run not published"

# Subset display order (base + variations, then inserts, then autographs).
SUBSET_ORDER = [
    "Base",
    "Design Variation",
    "Backward Hat Variation",
    "City Connection Variation",
    "No Cap Variation",
    "T80 Rookie Series",
    "Pitch Grips",
    "Cy Young",
    "Amundsen's South Pole Expedition SSP",
    "On-Card Autographs",
]
BASE_SUBSETS = {
    "Base", "Design Variation", "Backward Hat Variation",
    "City Connection Variation", "No Cap Variation",
}
AUTO_SUBSETS = {"On-Card Autographs"}

# File spelling -> stored canonical athlete name (rulings 9, 10).
NAME_FOLD = {
    "José Canseco": "Jose Canseco",
    "Edgar Martinez": "Edgar Martínez",
    "Tony Perez": "Tony Pérez",
    "Jacob DeGrom": "Jacob deGrom",
    "Rafael Flores Jr.": "Rafael Flores",
}
ROLE_OVERRIDE = {"Tony La Russa": "coach"}  # ruling 4

PARALLELS = [
    "Piedmont Back", "Sweet Caporal", "Sovereign", "Polar Bear", "Cycle",
    "American Beauty", "Broad Leaf", "Drum", "Gold Leaf", "Blank Back",
    "Wood Stock", "Cy Young",
]

BOX_CONFIG = json.dumps({
    "hobby": {
        "cards_per_pack": 10, "packs_per_box": 16, "boxes_per_case": 4,
        "autos_per_box": 1,
        "notes": "A master box holds 4 mini boxes of 4 packs each. 1 autograph per master box.",
    }
})


def canon(name):
    return unicodedata.normalize("NFC", name.strip())


def slugify(t):
    s = unicodedata.normalize("NFKD", t).encode("ascii", "ignore").decode("ascii")
    s = s.lower().strip()
    s = re.sub(r"[^\w\s-]", "", s)
    s = re.sub(r"[\s_]+", "-", s)
    return re.sub(r"-+", "-", s).strip("-")


def main():
    rows = [json.loads(l) for l in open(JSONL) if l.strip()]
    assert len(rows) == 795, f"expected 795 rows, got {len(rows)}"
    for r in rows:
        r["subject"] = NAME_FOLD.get(r["subject"], r["subject"])

    db = sqlite3.connect(DB_PATH)
    db.execute("PRAGMA journal_mode=WAL")
    db.execute("PRAGMA foreign_keys=ON")

    if db.execute("SELECT id FROM sets WHERE name = ? OR slug = ?", (SET_NAME, SET_SLUG)).fetchone():
        raise SystemExit(f"Set '{SET_NAME}' already exists — aborting.")

    try:
        cur = db.execute(
            """INSERT INTO sets (name, sport, season, league, tier, slug, is_visible,
                   sample_image_url, release_date, box_config, pack_odds, topps_url,
                   related_links, created_at)
               VALUES (?, 'Baseball', '2026', 'MLB', 'Standard', ?, 1,
                   ?, ?, ?, NULL, ?, ?, ?)""",
            (SET_NAME, SET_SLUG, f"/sets/{SET_SLUG}.jpg", "2027-01-07", BOX_CONFIG,
             TOPPS_URL, RELATED_LINKS, "2026-12-09T12:00:00Z"),
        )
        set_id = cur.lastrowid
        print(f"Created set id {set_id}")

        # subject -> role (event subjects carry role 'event'; La Russa 'coach')
        role_of = {}
        for r in rows:
            subj = r["subject"]
            if r.get("role") == "event":
                role_of[subj] = "event"
            elif subj in ROLE_OVERRIDE:
                role_of[subj] = ROLE_OVERRIDE[subj]
            else:
                role_of.setdefault(subj, "athlete")

        slug_cache = {}

        def goc(name):
            name = canon(name)
            r = db.execute("SELECT id FROM players WHERE set_id=? AND name=?", (set_id, name)).fetchone()
            if r:
                return r[0]
            base = slugify(name) or "player"
            c, i = base, 2
            while c in slug_cache:
                c = f"{base}-{i}"; i += 1
            slug_cache[c] = True
            return db.execute(
                """INSERT INTO players (set_id, name, slug, unique_cards, total_print_run,
                       one_of_ones, insert_set_count, subject_role)
                   VALUES (?, ?, ?, 0, 0, 0, 0, ?)""",
                (set_id, name, c, role_of.get(name, "athlete")),
            ).lastrowid

        # ── insert_sets in display order ──
        is_ids = {}
        for sub in SUBSET_ORDER:
            is_ids[sub] = db.execute(
                """INSERT INTO insert_sets (set_id, name, is_base, is_autograph, is_relic,
                       is_booklet, print_run, notes)
                   VALUES (?, ?, ?, ?, 0, 0, NULL, ?)""",
                (set_id, sub,
                 1 if sub in BASE_SUBSETS else 0,
                 1 if sub in AUTO_SUBSETS else 0,
                 SUBSET_NOTE_ALL),
            ).lastrowid
        print(f"Created {len(is_ids)} subsets")

        # ── appearances: per subset in seq order so pa.id order == seq order ──
        for sub in SUBSET_ORDER:
            sub_rows = sorted((r for r in rows if r["subset"] == sub), key=lambda r: r["seq"])
            isid = is_ids[sub]
            for r in sub_rows:
                db.execute(
                    """INSERT INTO player_appearances
                           (player_id, insert_set_id, card_number, is_rookie, team, subset_tag)
                       VALUES (?, ?, '', ?, ?, ?)""",
                    (goc(r["subject"]), isid,
                     1 if r.get("rookie") else 0,
                     r.get("team"), r.get("subset_tag")),
                )

        # ── parallels: 12 on Base only, print_run NULL, exclusivity NULL ──
        base_isid = is_ids["Base"]
        for pname in PARALLELS:
            db.execute(
                "INSERT INTO parallels (insert_set_id, name, print_run, exclusivity, note) VALUES (?, ?, NULL, NULL, ?)",
                (base_isid, pname, SUBSET_NOTE_ALL),
            )

        db.commit()

        # ── verification ──
        def q1(sql, *a):
            return db.execute(sql, a).fetchone()[0]

        n_sub = q1("SELECT COUNT(*) FROM insert_sets WHERE set_id=?", set_id)
        n_base = q1("SELECT COUNT(*) FROM insert_sets WHERE set_id=? AND is_base=1", set_id)
        n_auto = q1("SELECT COUNT(*) FROM insert_sets WHERE set_id=? AND is_autograph=1", set_id)
        n_relic = q1("SELECT COUNT(*) FROM insert_sets WHERE set_id=? AND is_relic=1", set_id)
        n_bk = q1("SELECT COUNT(*) FROM insert_sets WHERE set_id=? AND is_booklet=1", set_id)
        n_prnull = q1("SELECT COUNT(*) FROM insert_sets WHERE set_id=? AND print_run IS NULL", set_id)
        n_note = q1("SELECT COUNT(*) FROM insert_sets WHERE set_id=? AND notes=?", set_id, SUBSET_NOTE_ALL)
        n_app = q1("""SELECT COUNT(*) FROM player_appearances pa JOIN insert_sets i ON i.id=pa.insert_set_id
                      WHERE i.set_id=?""", set_id)
        n_players = q1("SELECT COUNT(*) FROM players WHERE set_id=?", set_id)
        n_event = q1("SELECT COUNT(*) FROM players WHERE set_id=? AND subject_role='event'", set_id)
        n_rookie = q1("""SELECT COUNT(*) FROM player_appearances pa JOIN insert_sets i ON i.id=pa.insert_set_id
                         WHERE i.set_id=? AND pa.is_rookie=1""", set_id)
        n_colink = q1("""SELECT COUNT(*) FROM appearance_co_players acp
                         JOIN player_appearances pa ON pa.id=acp.appearance_id
                         JOIN insert_sets i ON i.id=pa.insert_set_id WHERE i.set_id=?""", set_id)
        n_par = q1("""SELECT COUNT(*) FROM parallels p JOIN insert_sets i ON i.id=p.insert_set_id WHERE i.set_id=?""", set_id)
        n_par_base = q1("""SELECT COUNT(*) FROM parallels p JOIN insert_sets i ON i.id=p.insert_set_id
                           WHERE i.set_id=? AND i.name='Base'""", set_id)
        n_par_prnull = q1("""SELECT COUNT(*) FROM parallels p JOIN insert_sets i ON i.id=p.insert_set_id
                             WHERE i.set_id=? AND p.print_run IS NULL""", set_id)
        pack_odds = q1("SELECT pack_odds FROM sets WHERE id=?", set_id)
        n_emptycn = q1("""SELECT COUNT(*) FROM player_appearances pa JOIN insert_sets i ON i.id=pa.insert_set_id
                          WHERE i.set_id=? AND pa.card_number=''""", set_id)

        # per-subset appearance counts == distinct physical cards (empty card_number,
        # no co-links => each appearance is its own card).
        per_sub = dict(db.execute(
            """SELECT i.name, COUNT(*) FROM player_appearances pa JOIN insert_sets i ON i.id=pa.insert_set_id
               WHERE i.set_id=? GROUP BY i.id""", (set_id,)).fetchall())

        print(f"subsets={n_sub} (base={n_base} auto={n_auto} relic={n_relic} booklet={n_bk})")
        print(f"print_run_null={n_prnull} notes_set={n_note} appearances={n_app} players={n_players} (event={n_event})")
        print(f"rookie_appearances={n_rookie} co_links={n_colink} parallels={n_par} (base={n_par_base} prnull={n_par_prnull}) pack_odds={pack_odds} empty_card_numbers={n_emptycn}")
        print(f"per-subset: {per_sub}")

        EXPECT = {
            "Base": 300, "Design Variation": 300, "On-Card Autographs": 114,
            "City Connection Variation": 20, "T80 Rookie Series": 20,
            "No Cap Variation": 15, "Backward Hat Variation": 10,
            "Pitch Grips": 10, "Cy Young": 5, "Amundsen's South Pole Expedition SSP": 1,
        }
        assert n_sub == 10 and (n_base, n_auto, n_relic, n_bk) == (5, 1, 0, 0), "subset-flag gate failed"
        assert n_prnull == 10 and n_note == 10, "subset print_run/note gate failed"
        assert n_app == 795, f"appearance gate failed (795): {n_app}"
        assert n_emptycn == 795, f"empty card_number gate failed (795): {n_emptycn}"
        assert per_sub == EXPECT, f"per-subset gate failed: {per_sub}"
        assert n_players == 311, f"player gate failed (311): {n_players}"
        assert n_event == 11, f"event-subject gate failed (11): {n_event}"
        assert n_rookie == 161, f"rookie gate failed (161): {n_rookie}"
        assert n_colink == 0, f"co-player link gate failed (0): {n_colink}"
        assert n_par == 12 and n_par_base == 12 and n_par_prnull == 12, "parallel gate failed (12 on Base, all NULL)"
        assert pack_odds is None, "pack_odds gate failed (NULL)"

        # ── spot-checks ──
        def cards(sub, seq):
            return db.execute(
                """SELECT p.name, pa.team, pa.is_rookie, pa.subset_tag, p.subject_role
                   FROM player_appearances pa JOIN players p ON p.id=pa.player_id
                   JOIN insert_sets i ON i.id=pa.insert_set_id
                   WHERE i.set_id=? AND i.name=?
                   ORDER BY pa.id""", (set_id, sub)).fetchall()

        base = cards("Base", None)
        assert base[0][:2] == ("Shohei Ohtani", "Los Angeles Dodgers"), f"Base first: {base[0]}"
        assert base[-1][:2] == ("Cy Young", "Boston Red Sox"), f"Base last: {base[-1]}"

        def find(sub, name):
            return [r for r in cards(sub, None) if r[0] == name]
        assert find("Base", "Trey Yesavage") and find("Base", "Trey Yesavage")[0][1] == "Toronto Blue Jays" and find("Base", "Trey Yesavage")[0][2] == 1, "Yesavage"
        assert find("Base", "Nolan Ryan")[0][1] == "California Angels", "Nolan Ryan"
        assert find("Base", "Babe Ruth")[0][1] == "Boston Braves", "Babe Ruth"
        assert find("Base", "Andre Dawson")[0][1] == "Montréal Expos", "Andre Dawson"
        assert find("Base", "Connelly Early")[0][1] == "Washington Nationals", "Connelly Early Base"
        assert find("On-Card Autographs", "Connelly Early")[0][1] == "Boston Red Sox", "Connelly Early OCA"
        assert find("No Cap Variation", "Pedro Martínez"), "Pedro Martínez No Cap"
        # Canseco folded to stored "Jose Canseco" on all four subsets
        assert find("On-Card Autographs", "Jose Canseco"), "Jose Canseco OCA (folded)"
        assert find("Base", "Jose Canseco"), "Jose Canseco Base (folded)"
        assert not find("Base", "José Canseco"), "José Canseco must be folded away"
        # Cy Young insert: 5 rows, captions in subset_tag, last = Boston Rustlers
        cy = cards("Cy Young", None)
        assert len(cy) == 5 and all(r[3] for r in cy), f"Cy Young insert captions: {cy}"
        assert cy[-1][3] == "Wins 511th and final game in 1911" and cy[-1][1] == "Boston Rustlers", f"Cy Young last: {cy[-1]}"
        # Pitch Grips: Knuckle-curve team NULL, role event
        kc = find("Pitch Grips", "Knuckle-curve")
        assert kc and kc[0][1] is None and kc[0][4] == "event", f"Knuckle-curve: {kc}"
        # T80 Rookie Series: 20 rows all rookies
        t80 = cards("T80 Rookie Series", None)
        assert len(t80) == 20 and all(r[2] == 1 for r in t80), "T80 rookies"
        # Design Variation: 300 rows, 54 rookies
        dv = cards("Design Variation", None)
        assert len(dv) == 300 and sum(1 for r in dv if r[2] == 1) == 54, "Design Variation rookies"
        # Rafael Flores Jr. folded to Rafael Flores
        assert find("Base", "Rafael Flores") and not find("Base", "Rafael Flores Jr."), "Rafael Flores fold"
        # manager roles
        assert db.execute("SELECT subject_role FROM players WHERE set_id=? AND name='Tony La Russa'", (set_id,)).fetchone()[0] == "coach", "La Russa coach"
        assert db.execute("SELECT subject_role FROM players WHERE set_id=? AND name='Billy Martin'", (set_id,)).fetchone()[0] == "athlete", "Billy Martin athlete"

        print("ALL LOCAL GATES PASSED.")
        print(f"DONE. set id {set_id}")
    except Exception:
        db.rollback()
        raise
    finally:
        db.close()


if __name__ == "__main__":
    main()
