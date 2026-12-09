"""
Seed: 2026 Topps Museum Collection World Baseball Classic
      — full checklist (479 cards, 10 subsets). No parallels, no pack odds.

Source:
  scratchpad/mcwbc.jsonl — 479 card rows: {subset, card_number, subject, team,
                           co_players?:[{subject, team}]}. No rookie flags.
                           19 rows carry one co_player each (Dual autos) -> the
                           subject + the co_player each get an appearance at the
                           same (insert_set, card_number): 479 + 19 = 498 rows.

Rulings applied (Phase 0 report + go, 2026-12-09):
  1. league "World Baseball Classic" (406/399 storing MLB is legacy, not changed).
  2. tier Premium (follows 913).
  3. 20 subjects have no Baseball athlete under any spelling -> build-athletes will
     MINT them as new Baseball athletes (role athlete). Players stays 144. The other
     124 match an existing athlete by exact (name, sport); the national-team string
     is team-agnostic for athlete matching, so no duplicates are created.
  4. Country strings as the PDF prints them: "USA" and "Japan" (both existing Baseball
     team forms). Not folded to "United States" / "Samurai Japan".
  5. Subset names exactly as the PDF prints them, all ten (Atelier "...Book Card",
     Signature Swatches without Dual/Triple, "Museum Memorabilia" without I/II).
  6. box_config hobby only: 8 cards/pack, 1 pack/box, 8 boxes/case, autos_per_box 2,
     relics_per_box 1 (the live Break Hit Calculator keys). pack_odds NULL.

  Every subset: print_run NULL, note "print run not published".
  All subjects role athlete (no celebrities).

Run post-seed.ts then migrate-to-turso.ts --set 2026-topps-museum-collection-world-baseball-classic.
Usage: python3 scripts/seed_mcwbc_2026.py
"""
import sqlite3, os, json, re, unicodedata

DB_PATH = os.path.join(os.path.dirname(__file__), "..", "the-c-list.db")
JSONL = os.path.join(os.path.dirname(__file__), "..", "scratchpad", "mcwbc.jsonl")

SET_NAME = "2026 Topps Museum Collection World Baseball Classic"
SET_SLUG = "2026-topps-museum-collection-world-baseball-classic"
TOPPS_URL = "https://www.topps.com/pages/topps-museum-collection-world-baseball-classic"

SUBSET_NOTE_ALL = "print run not published"

BASE_SUBSETS = {"Base"}
AUTO_SUBSETS = {  # is_autograph=1 (5)
    "Archival Autographs",
    "Atelier Autographed Book Card",
    "Single Player Signature Swatches Relic Autographs",
    "Dual Player Signature Swatches Relic Autographs",
    "Nameplate Patch Relic Book Autographs",
}
RELIC_SUBSETS = {  # is_relic=1 (6)
    "Single Player Signature Swatches Relic Autographs",
    "Dual Player Signature Swatches Relic Autographs",
    "Nameplate Patch Relic Book Autographs",
    "Meaningful Material Relics",
    "WBC Base Relic Card",
    "Museum Memorabilia",
}
BOOKLET_SUBSETS = {  # is_booklet=1 (2)
    "Atelier Autographed Book Card",
    "Nameplate Patch Relic Book Autographs",
}
# insert (no flags): Home Field (1)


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
    assert len(rows) == 479, f"expected 479 rows, got {len(rows)}"

    box_config = json.dumps({
        "hobby": {"cards_per_pack": 8, "packs_per_box": 1, "boxes_per_case": 8,
                  "autos_per_box": 2, "relics_per_box": 1,
                  "notes": "2 autographs and 1 relic per box."},
    })

    db = sqlite3.connect(DB_PATH)
    db.execute("PRAGMA journal_mode=WAL")
    db.execute("PRAGMA foreign_keys=ON")

    if db.execute("SELECT id FROM sets WHERE name = ?", (SET_NAME,)).fetchone():
        raise SystemExit(f"Set '{SET_NAME}' already exists — aborting.")

    try:
        cur = db.execute(
            """INSERT INTO sets (name, sport, season, league, tier, slug, is_visible,
                   sample_image_url, release_date, box_config, pack_odds, topps_url,
                   related_links, created_at)
               VALUES (?, 'Baseball', '2026', 'World Baseball Classic', 'Premium', ?, 1,
                   ?, ?, ?, NULL, ?, NULL, ?)""",
            (SET_NAME, SET_SLUG, f"/sets/{SET_SLUG}.jpg", "2027-01-06", box_config,
             TOPPS_URL, "2026-12-09T12:00:00Z"),
        )
        set_id = cur.lastrowid
        print(f"Created set id {set_id}")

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
                   VALUES (?, ?, ?, 0, 0, 0, 0, 'athlete')""",
                (set_id, name, c),
            ).lastrowid

        # ── insert_sets: card-file first-appearance order ──
        is_ids = {}
        order = []
        for r in rows:
            if r["subset"] not in is_ids:
                order.append(r["subset"]); is_ids[r["subset"]] = None
        for sub in order:
            is_ids[sub] = db.execute(
                """INSERT INTO insert_sets (set_id, name, is_base, is_autograph, is_relic,
                       is_booklet, print_run, notes)
                   VALUES (?, ?, ?, ?, ?, ?, NULL, ?)""",
                (set_id, sub,
                 1 if sub in BASE_SUBSETS else 0,
                 1 if sub in AUTO_SUBSETS else 0,
                 1 if sub in RELIC_SUBSETS else 0,
                 1 if sub in BOOKLET_SUBSETS else 0,
                 SUBSET_NOTE_ALL),
            ).lastrowid
        print(f"Created {len(is_ids)} subsets")

        # ── appearances (subject + any co_players, same insert_set/card_number) ──
        for r in rows:
            isid = is_ids[r["subset"]]
            cn = str(r["card_number"])
            db.execute(
                """INSERT INTO player_appearances
                       (player_id, insert_set_id, card_number, is_rookie, team, subset_tag)
                   VALUES (?, ?, ?, 0, ?, NULL)""",
                (goc(r["subject"]), isid, cn, r.get("team")),
            )
            for cp in (r.get("co_players") or []):
                db.execute(
                    """INSERT INTO player_appearances
                           (player_id, insert_set_id, card_number, is_rookie, team, subset_tag)
                       VALUES (?, ?, ?, 0, ?, NULL)""",
                    (goc(cp["subject"]), isid, cn, cp.get("team")),
                )

        # ── co-player links: bidirectional ordered pairs per (insert_set, card_number) ──
        apps = db.execute(
            """SELECT pa.id, pa.insert_set_id, pa.card_number, pa.player_id
               FROM player_appearances pa JOIN insert_sets i ON i.id=pa.insert_set_id
               WHERE i.set_id=?""", (set_id,)).fetchall()
        groups = {}
        for aid, isid, cn, pid in apps:
            groups.setdefault((isid, cn), []).append((aid, pid))
        for grp in groups.values():
            if len(grp) < 2:
                continue
            for aid, _ in grp:
                for oid, opid in grp:
                    if oid == aid:
                        continue
                    db.execute(
                        "INSERT INTO appearance_co_players (appearance_id, co_player_id) VALUES (?, ?)",
                        (aid, opid))

        db.commit()

        # ── verification ──
        def q1(sql, *a):
            return db.execute(sql, a).fetchone()[0]

        n_sub = q1("SELECT COUNT(*) FROM insert_sets WHERE set_id=?", set_id)
        n_base = q1("SELECT COUNT(*) FROM insert_sets WHERE set_id=? AND is_base=1", set_id)
        n_auto = q1("SELECT COUNT(*) FROM insert_sets WHERE set_id=? AND is_autograph=1", set_id)
        n_relic = q1("SELECT COUNT(*) FROM insert_sets WHERE set_id=? AND is_relic=1", set_id)
        n_bk = q1("SELECT COUNT(*) FROM insert_sets WHERE set_id=? AND is_booklet=1", set_id)
        n_autorelic = q1("SELECT COUNT(*) FROM insert_sets WHERE set_id=? AND is_autograph=1 AND is_relic=1", set_id)
        n_ins = q1("SELECT COUNT(*) FROM insert_sets WHERE set_id=? AND is_base=0 AND is_autograph=0 AND is_relic=0", set_id)
        n_prnull = q1("SELECT COUNT(*) FROM insert_sets WHERE set_id=? AND print_run IS NULL", set_id)
        n_note = q1("SELECT COUNT(*) FROM insert_sets WHERE set_id=? AND notes=?", set_id, SUBSET_NOTE_ALL)
        n_cards = q1("""SELECT COUNT(DISTINCT pa.insert_set_id || ':' || pa.card_number)
                        FROM player_appearances pa JOIN insert_sets i ON i.id=pa.insert_set_id
                        WHERE i.set_id=?""", set_id)
        n_app = q1("""SELECT COUNT(*) FROM player_appearances pa JOIN insert_sets i ON i.id=pa.insert_set_id
                      WHERE i.set_id=?""", set_id)
        n_players = q1("SELECT COUNT(*) FROM players WHERE set_id=?", set_id)
        n_rookie = q1("""SELECT COUNT(*) FROM player_appearances pa JOIN insert_sets i ON i.id=pa.insert_set_id
                         WHERE i.set_id=? AND pa.is_rookie=1""", set_id)
        n_colink = q1("""SELECT COUNT(*) FROM appearance_co_players acp
                         JOIN player_appearances pa ON pa.id=acp.appearance_id
                         JOIN insert_sets i ON i.id=pa.insert_set_id WHERE i.set_id=?""", set_id)
        n_celeb = q1("SELECT COUNT(*) FROM players WHERE set_id=? AND subject_role='celebrity'", set_id)
        n_countries = q1("""SELECT COUNT(DISTINCT pa.team) FROM player_appearances pa
                            JOIN insert_sets i ON i.id=pa.insert_set_id WHERE i.set_id=?""", set_id)
        n_par = q1("""SELECT COUNT(*) FROM parallels p JOIN insert_sets i ON i.id=p.insert_set_id WHERE i.set_id=?""", set_id)
        pack_odds = q1("SELECT pack_odds FROM sets WHERE id=?", set_id)
        bc = json.loads(q1("SELECT box_config FROM sets WHERE id=?", set_id))["hobby"]

        print(f"subsets={n_sub} (base={n_base} auto={n_auto} relic={n_relic} booklet={n_bk} auto_relic={n_autorelic} insert={n_ins})")
        print(f"print_run_null={n_prnull}  notes_set={n_note}  cards={n_cards}  appearances={n_app}  players={n_players}  countries={n_countries}")
        print(f"rookie_appearances={n_rookie}  co_links={n_colink}  celebrity_players={n_celeb}  parallels={n_par}  pack_odds={pack_odds}")
        print(f"box_config hobby={bc}")

        assert n_sub == 10 and (n_base, n_auto, n_relic, n_bk, n_ins) == (1, 5, 6, 2, 1), "subset-flag gate failed"
        assert n_autorelic == 3, "auto-relic gate failed (expected 3)"
        assert n_prnull == 10 and n_note == 10, "subset print_run/note gate failed (all 10 NULL + noted)"
        assert n_cards == 479, "card count gate failed (479)"
        assert n_app == 498, "appearance count gate failed (498)"
        assert n_colink == 38, "co-player link gate failed (38)"
        assert n_players == 144, "player count gate failed (144)"
        assert n_rookie == 0, "rookie gate failed (0)"
        assert n_celeb == 0, "celebrity gate failed (0)"
        assert n_countries == 20, f"country count gate failed (expected 20, got {n_countries})"
        assert n_par == 0, "parallels gate failed (0)"
        assert pack_odds is None, "pack_odds gate failed (NULL)"
        assert bc == {"cards_per_pack": 8, "packs_per_box": 1, "boxes_per_case": 8,
                      "autos_per_box": 2, "relics_per_box": 1,
                      "notes": "2 autographs and 1 relic per box."}, "box_config gate failed"

        # ── spot-checks ──
        def card(sub, cn):
            return db.execute(
                """SELECT p.name, pa.team FROM player_appearances pa
                   JOIN players p ON p.id=pa.player_id
                   JOIN insert_sets i ON i.id=pa.insert_set_id
                   WHERE i.set_id=? AND i.name=? AND pa.card_number=?
                   ORDER BY pa.id""", (set_id, sub, cn)).fetchall()
        def ck(sub, cn, exp):
            got = card(sub, cn)
            assert got == exp, f"spot-check {sub} #{cn}: expected {exp}, got {got}"
        ck("Base", "1", [("Aaron Judge", "USA")])
        ck("Base", "50", [("Shohei Ohtani", "Japan")])
        ck("Base", "68", [("Ondrej Satoria", "Czechia")])
        ck("Base", "100", [("Paul Skenes", "USA")])
        ck("Base", "36", [("Jazz Chisholm Jr.", "Great Britain")])
        ck("Archival Autographs", "AA-RS", [("RJ Schreck", "Israel")])
        ck("Atelier Autographed Book Card", "AABC-AP", [("Albert Pujols", "Dominican Republic")])
        ck("Nameplate Patch Relic Book Autographs", "NRBA-CK", [("Clayton Kershaw", "USA")])
        ck("WBC Base Relic Card", "WBCR-DH", [("Darell Hernaiz", "Puerto Rico")])
        ck("Museum Memorabilia", "MM-SF", [("Stuart Fairchild", "Chinese Taipei")])
        ck("Home Field", "HA-9", [("Travis Bazzana", "Australia")])
        # dual autographs: subject first, co-player second (insert order)
        ck("Dual Player Signature Swatches Relic Autographs", "DAR-JO",
           [("Shohei Ohtani", "Japan"), ("Aaron Judge", "USA")])
        ck("Dual Player Signature Swatches Relic Autographs", "DAR-OM",
           [("Munetaka Murakami", "Japan"), ("Shohei Ohtani", "Japan")])
        ck("Dual Player Signature Swatches Relic Autographs", "DAR-SS",
           [("Tarik Skubal", "USA"), ("Paul Skenes", "USA")])
        # Willson vs William Contreras are two different players
        wc = card("Meaningful Material Relics", "MMR-WC")
        wco = card("Meaningful Material Relics", "MMR-WCO")
        assert wc == [("Willson Contreras", "Venezuela")], f"MMR-WC: {wc}"
        assert wco == [("William Contreras", "Venezuela")], f"MMR-WCO: {wco}"
        wc_id = q1("SELECT id FROM players WHERE set_id=? AND name='Willson Contreras'", set_id)
        wco_id = q1("SELECT id FROM players WHERE set_id=? AND name='William Contreras'", set_id)
        assert wc_id != wco_id, "Willson/William Contreras must be distinct players"

        print("ALL LOCAL GATES PASSED.")
        print(f"DONE. set id {set_id}")
    except Exception:
        db.rollback()
        raise
    finally:
        db.close()


if __name__ == "__main__":
    main()
