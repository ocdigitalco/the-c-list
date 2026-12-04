"""
Seed: 2026 Topps Royalty WWE — full checklist (878 cards, 38 subsets + Liquid Silver)
+ odds + parallels.

Sources:
  scratchpad/rwwe.jsonl      — 878 card rows: subset, card_number, subject, team (brand),
                               optional rookie, optional co_players[{subject, team, rookie?}].
  scratchpad/rwweodds.jsonl  — 144 rows: 39 subset lines (parallel=null) carrying the
                               subset base print_run + hobby odds, and 105 parallel lines
                               (parallel, print_run, hobby odds). One subset (Liquid Silver)
                               has no_checklist=1 and no card rows.

Rulings applied (Phase 0 report + go, 2026-12-04):
  Release date 2026-12-04. Tier Premium. sport Wrestling / league WWE.
  box_config.hobby: 10 cards/pack, 1 pack/box, 4 boxes/case, autos_per_box 6,
    relics_per_box 2 (the field the Break Hit Calculator reads; not the dead
    memorabilia field 911 shipped with, which no code reads), notes "6 autographs
    and 2 relics per box."
  topps_url https://www.topps.com/pages/topps-royalty-wwe. related_links NULL.

  FOLDS (6) — stored canonical wins; seed under the DB name so build-athletes links by
  exact (name, sport) instead of minting a duplicate. "The Demon" Finn Bálor stays a
  SEPARATE athlete from Finn Bálor. Player count stays 242.
  PERSONAS stored as printed -> new athletes: Papa Shango, Kama Mustafa, The Goodfather,
  Ron Cena (12 new athletes total; all role 'athlete'). No celebrities.

  SUBSETS: 1 base / 30 autograph (10 also relic) / 17 relic (10 auto-relic + 7 relic-only)
  / 1 booklet / 1 plain insert (Liquid Silver) = 39 subsets. Seven anniversary subsets at
  /10. Austin 316 Relics is a 1/1 numbered parent, no Platinum parallel. Liquid Silver:
  0 cards, print_run NULL, Liquid Gold 1/1 parallel, both odds keys.

Run post-seed.ts then migrate-to-turso.ts --set 2026-topps-royalty-wwe.
Usage: python3 scripts/seed_royalty_wwe_2026.py
"""
import sqlite3, os, json, re, unicodedata

DB_PATH = os.path.join(os.path.dirname(__file__), "..", "the-c-list.db")
JSONL = os.path.join(os.path.dirname(__file__), "..", "scratchpad", "rwwe.jsonl")
ODDS = os.path.join(os.path.dirname(__file__), "..", "scratchpad", "rwweodds.jsonl")

SET_NAME = "2026 Topps Royalty WWE"
SET_SLUG = "2026-topps-royalty-wwe"
TOPPS_URL = "https://www.topps.com/pages/topps-royalty-wwe"

# 6 folds: file form -> stored canonical name (build-athletes matches by exact name).
NAME_FIX = {
    "Dominik Mysterio": '"Dirty" Dominik Mysterio',
    "Seth Rollins": 'Seth "Freakin" Rollins',
    "IYO SKY": "Iyo Sky",
    "Brutus Beefcake": 'Brutus "The Barber" Beefcake',
    "Jerry Lawler": 'Jerry "The King" Lawler',
    '"The Demon" Finn Bálor': "Demon Finn Bálor",
}

CELEBRITIES = set()  # 902 ruling: referees/announcers/managers are all role 'athlete'

BASE_SUBSETS = {"Base"}
AUTO_RELIC = {                                   # is_autograph=1 AND is_relic=1 (10)
    "Royalty Relic Autographs", "Regalia Relic Signatures", "Triumph Relic Signatures",
    "Superior Relic Autographs", "Four Corner Relic Autographs",
    "Authentic Footwear Relic Autographs", "WrestleMania Patch Autographs",
    "In The Moment Autograph Jumbo Relic Booklet", "Dual Superstar Relic Autographs",
    "USA 250 Patch Autographs",
}
PURE_AUTO = {                                    # is_autograph=1 only (20)
    "Royalty Autographs", "Imperial Ink", "Superior Signatures", "Evolution Autographs",
    "Influential Ink", "In Ring Ink", "Crowning Achievements", "Dual Autographs",
    "Triple Threat Autographs", "Fatal 4 Way Autographs", "Written Into History",
    "Sovereign Superstar Signatures", "Welcome to the Club",
    "Stone Cold Steve Austin 30th Anniversary Autographs",
    "Dudley Boyz 30th Anniversary Autographs", "CM Punk 20th Anniversary Autographs",
    "The Rock 30th Anniversary Autographs", "nWo 30th Anniversary Autographs",
    "Lita 25th Anniversary Autographs", "Trish Stratus 25th Anniversary Autographs",
}
PURE_RELIC = {                                   # is_relic=1 only (7)
    "Regalia Relics", "Star Relics", "Relic Jewels", "Prodigious Pairings",
    "Austin 316 Relics", "The Phenomenal One Relics", "Best in the World Relics",
}
BOOKLETS = {"In The Moment Autograph Jumbo Relic Booklet"}  # is_booklet=1 (1, in AUTO_RELIC)
# plain insert (no flags): "Liquid Silver"

SUBSET_NOTES = {
    "Austin 316 Relics": "All cards are the Platinum version, numbered 1/1.",
    "Authentic Footwear Relic Autographs": "Print run not published.",
    "The Phenomenal One Relics": "Print run not published.",
    "Best in the World Relics": "Print run not published.",
    "WrestleMania Patch Autographs": "Redemption cards.",
    "USA 250 Patch Autographs": "Redemption cards.",
    "Liquid Silver": "Checklist not yet published.",
}


def canon(name):
    name = name.strip()
    name = NAME_FIX.get(name, name)
    return unicodedata.normalize("NFC", name)


def slugify(t):
    s = unicodedata.normalize("NFKD", t).encode("ascii", "ignore").decode("ascii")
    s = s.lower().strip()
    s = re.sub(r"[^\w\s-]", "", s)
    s = re.sub(r"[\s_]+", "-", s)
    return re.sub(r"-+", "-", s).strip("-")


def to_denom(s):
    return int(s.split(":", 1)[1])


def main():
    rows = [json.loads(l) for l in open(JSONL) if l.strip()]
    assert len(rows) == 878, f"expected 878 rows, got {len(rows)}"
    odds = [json.loads(l) for l in open(ODDS) if l.strip()]
    assert len(odds) == 144, f"expected 144 odds rows, got {len(odds)}"

    # ── derive subset print_runs + pack_odds + parallel rows from the odds file ──
    subset_pr = {}
    hobby_odds = {}
    parallel_rows = []
    odds_subsets = []
    for o in odds:
        sub = o["subset"]
        par = o.get("parallel")
        pr = o.get("print_run")
        hob = (o.get("odds") or {}).get("hobby")
        if not par:
            subset_pr[sub] = o.get("subset_print_run")
            odds_subsets.append(sub)
            key = sub
        else:
            parallel_rows.append((sub, par, pr))
            key = f"{sub} {par}"
        assert hob, f"odds line missing hobby odds: {o}"
        hobby_odds[key] = to_denom(hob)
    assert len(parallel_rows) == 105, f"expected 105 parallels, got {len(parallel_rows)}"
    assert len(hobby_odds) == 144, f"expected 144 hobby odds keys, got {len(hobby_odds)}"

    box_config = json.dumps({
        "hobby": {
            "cards_per_pack": 10, "packs_per_box": 1, "boxes_per_case": 4,
            "autos_per_box": 6, "relics_per_box": 2,
            "notes": "6 autographs and 2 relics per box.",
        },
    })
    pack_odds = json.dumps({"hobby": hobby_odds})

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
               VALUES (?, 'Wrestling', '2026', 'WWE', 'Premium', ?, 1, ?, ?, ?, ?, ?, NULL, ?)""",
            (SET_NAME, SET_SLUG, f"/sets/{SET_SLUG}.jpg", "2026-12-04", box_config,
             pack_odds, TOPPS_URL, "2026-12-04T12:00:00Z"),
        )
        set_id = cur.lastrowid
        print(f"Created set id {set_id}")

        slug_cache = {}

        def goc(name):
            name = canon(name)
            r = db.execute("SELECT id FROM players WHERE set_id=? AND name=?", (set_id, name)).fetchone()
            if r:
                return r[0]
            role = "celebrity" if name in CELEBRITIES else "athlete"
            base = slugify(name) or "player"
            c, i = base, 2
            while c in slug_cache:
                c = f"{base}-{i}"; i += 1
            slug_cache[c] = True
            return db.execute(
                """INSERT INTO players (set_id, name, slug, unique_cards, total_print_run,
                       one_of_ones, insert_set_count, subject_role)
                   VALUES (?, ?, ?, 0, 0, 0, 0, ?)""",
                (set_id, name, c, role),
            ).lastrowid

        # ── insert_sets: card-file first-appearance order, then odds-only subsets
        #    (Liquid Silver) appended last ──
        is_ids = {}
        order = []
        for r in rows:
            if r["subset"] not in is_ids:
                order.append(r["subset"]); is_ids[r["subset"]] = None
        for sub in odds_subsets:
            if sub not in is_ids:
                order.append(sub); is_ids[sub] = None
        for sub in order:
            is_ids[sub] = db.execute(
                """INSERT INTO insert_sets (set_id, name, is_base, is_autograph, is_relic,
                       is_booklet, print_run, notes)
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?)""",
                (set_id, sub,
                 1 if sub in BASE_SUBSETS else 0,
                 1 if (sub in AUTO_RELIC or sub in PURE_AUTO) else 0,
                 1 if (sub in AUTO_RELIC or sub in PURE_RELIC) else 0,
                 1 if sub in BOOKLETS else 0,
                 subset_pr.get(sub),
                 SUBSET_NOTES.get(sub)),
            ).lastrowid
        print(f"Created {len(is_ids)} subsets")

        for sub in subset_pr:
            assert sub in is_ids, f"odds subset not in checklist: {sub!r}"
        for sub, _, _ in parallel_rows:
            assert sub in is_ids, f"parallel subset not in checklist: {sub!r}"

        # ── parallels ──
        for sub, par, pr in parallel_rows:
            db.execute(
                "INSERT INTO parallels (insert_set_id, name, print_run) VALUES (?, ?, ?)",
                (is_ids[sub], par, pr))

        # ── appearances (main + per co-player) ──
        for r in rows:
            card = str(r["card_number"])
            isid = is_ids[r["subset"]]
            pid = goc(r["subject"])
            db.execute(
                """INSERT INTO player_appearances
                       (player_id, insert_set_id, card_number, is_rookie, team, subset_tag)
                   VALUES (?, ?, ?, ?, ?, NULL)""",
                (pid, isid, card, 1 if r.get("rookie") else 0, r.get("team")),
            )
            for cp in (r.get("co_players") or []):
                cpid = goc(cp["subject"])
                db.execute(
                    """INSERT INTO player_appearances
                           (player_id, insert_set_id, card_number, is_rookie, team, subset_tag)
                       VALUES (?, ?, ?, ?, ?, NULL)""",
                    (cpid, isid, card, 1 if cp.get("rookie") else 0, cp.get("team")),
                )

        # ── bidirectional co-player links (group by insert_set, card_number) ──
        groups = {}
        for app_id, isid, card, pid in db.execute(
            """SELECT pa.id, pa.insert_set_id, pa.card_number, pa.player_id
               FROM player_appearances pa JOIN insert_sets i ON i.id=pa.insert_set_id
               WHERE i.set_id=?""", (set_id,)):
            groups.setdefault((isid, card), []).append((app_id, pid))
        link_count = 0
        for members in groups.values():
            if len(members) < 2:
                continue
            for app_id, _ in members:
                for other_id, other_pid in members:
                    if other_id == app_id:
                        continue
                    db.execute(
                        "INSERT INTO appearance_co_players (appearance_id, co_player_id) VALUES (?, ?)",
                        (app_id, other_pid))
                    link_count += 1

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
        n_pr = q1("SELECT COUNT(*) FROM insert_sets WHERE set_id=? AND print_run IS NOT NULL", set_id)
        n_prnull = q1("SELECT COUNT(*) FROM insert_sets WHERE set_id=? AND print_run IS NULL", set_id)
        n_cards = q1("""SELECT COUNT(DISTINCT pa.insert_set_id || ':' || pa.card_number)
                        FROM player_appearances pa JOIN insert_sets i ON i.id=pa.insert_set_id
                        WHERE i.set_id=?""", set_id)
        n_app = q1("""SELECT COUNT(*) FROM player_appearances pa JOIN insert_sets i ON i.id=pa.insert_set_id
                      WHERE i.set_id=?""", set_id)
        n_players = q1("SELECT COUNT(*) FROM players WHERE set_id=?", set_id)
        n_rookie = q1("""SELECT COUNT(*) FROM player_appearances pa JOIN insert_sets i ON i.id=pa.insert_set_id
                         WHERE i.set_id=? AND pa.is_rookie=1""", set_id)
        n_rookie_people = q1("""SELECT COUNT(DISTINCT pa.player_id) FROM player_appearances pa
                         JOIN insert_sets i ON i.id=pa.insert_set_id
                         WHERE i.set_id=? AND pa.is_rookie=1""", set_id)
        n_duals = q1("""SELECT COUNT(*) FROM (SELECT pa.insert_set_id, pa.card_number
                          FROM player_appearances pa JOIN insert_sets i ON i.id=pa.insert_set_id
                          WHERE i.set_id=? GROUP BY pa.insert_set_id, pa.card_number HAVING COUNT(*)=2)""", set_id)
        n_triples = q1("""SELECT COUNT(*) FROM (SELECT pa.insert_set_id, pa.card_number
                          FROM player_appearances pa JOIN insert_sets i ON i.id=pa.insert_set_id
                          WHERE i.set_id=? GROUP BY pa.insert_set_id, pa.card_number HAVING COUNT(*)=3)""", set_id)
        n_four = q1("""SELECT COUNT(*) FROM (SELECT pa.insert_set_id, pa.card_number
                          FROM player_appearances pa JOIN insert_sets i ON i.id=pa.insert_set_id
                          WHERE i.set_id=? GROUP BY pa.insert_set_id, pa.card_number HAVING COUNT(*)=4)""", set_id)
        n_celeb = q1("SELECT COUNT(*) FROM players WHERE set_id=? AND subject_role='celebrity'", set_id)
        n_par = q1("""SELECT COUNT(*) FROM parallels p JOIN insert_sets i ON i.id=p.insert_set_id WHERE i.set_id=?""", set_id)
        n_par_pr = q1("""SELECT COUNT(*) FROM parallels p JOIN insert_sets i ON i.id=p.insert_set_id
                         WHERE i.set_id=? AND p.print_run IS NOT NULL""", set_id)
        n_par_one = q1("""SELECT COUNT(*) FROM parallels p JOIN insert_sets i ON i.id=p.insert_set_id
                         WHERE i.set_id=? AND p.print_run=1""", set_id)
        base_n = q1("""SELECT COUNT(*) FROM player_appearances pa JOIN insert_sets i ON i.id=pa.insert_set_id
                       WHERE i.set_id=? AND i.name='Base'""", set_id)
        ls_cards = q1("""SELECT COUNT(*) FROM player_appearances pa JOIN insert_sets i ON i.id=pa.insert_set_id
                       WHERE i.set_id=? AND i.name='Liquid Silver'""", set_id)
        a316_platinum = q1("""SELECT COUNT(*) FROM parallels p JOIN insert_sets i ON i.id=p.insert_set_id
                       WHERE i.set_id=? AND i.name='Austin 316 Relics' AND p.name='Platinum'""", set_id)
        n_oddskeys = len(json.loads(q1("SELECT pack_odds FROM sets WHERE id=?", set_id))["hobby"])

        print(f"subsets={n_sub} (base={n_base} auto={n_auto} relic={n_relic} booklet={n_bk} auto_relic={n_autorelic} insert={n_ins})")
        print(f"subset_print_runs set={n_pr} null={n_prnull}  cards={n_cards}  appearances={n_app}  players={n_players}")
        print(f"rookie_appearances={n_rookie} across {n_rookie_people} players  dual={n_duals} triple={n_triples} four={n_four}  co_links={link_count}")
        print(f"celebrity_players={n_celeb}  parallels={n_par} (numbered={n_par_pr}, one_of_one={n_par_one})  pack_odds_hobby_keys={n_oddskeys}")
        print(f"Base_cards={base_n}  LiquidSilver_cards={ls_cards}  Austin316_Platinum_parallels={a316_platinum}")

        assert n_sub == 39 and (n_base, n_auto, n_relic, n_bk, n_ins) == (1, 30, 17, 1, 1), "subset-flag gate failed"
        assert n_autorelic == 10, "auto-relic gate failed (expected 10)"
        assert n_pr == 35 and n_prnull == 4, "subset print_run gate failed (35 set / 4 null)"
        assert n_cards == 878, "card count gate failed"
        assert n_app == 969, "appearance count gate failed (878 + 91 co-players)"
        assert n_players == 242, "player count gate failed (expected 242)"
        assert n_rookie == 40 and n_rookie_people == 11, "rookie gate failed (40 rows / 11 people)"
        assert n_duals == 56 and n_triples == 10 and n_four == 5, "multi-subject gate failed (56/10/5)"
        assert link_count == 232, "co-player link gate failed (expected 232)"
        assert n_celeb == 0, "celebrity-role gate failed (expected 0; all athlete)"
        assert n_par == 105 and n_par_pr == 105 and n_par_one == 28, "parallel gate failed (105, all numbered, 28 one-of-one)"
        assert a316_platinum == 0, "Austin 316 Relics must have no Platinum parallel"
        assert ls_cards == 0, "Liquid Silver must have 0 cards"
        assert n_oddskeys == 144, "pack_odds gate failed (144 hobby keys)"
        assert base_n == 100, "base card gate failed (100)"
        print("ALL LOCAL GATES PASSED.")
        print(f"DONE. set id {set_id}")
    except Exception:
        db.rollback()
        raise
    finally:
        db.close()


if __name__ == "__main__":
    main()
