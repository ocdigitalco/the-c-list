"""
Seed: 2026 Bowman U Signature Football — full checklist (585 cards, 15 subsets)
+ Hobby and Mega odds + parallels.

Sources:
  scratchpad/busf.jsonl      — 585 card rows: subset, card_number, subject, team.
                               No rookies, no co-players (one subject per card).
  scratchpad/busfodds.jsonl  — 93 rows: 9 subset lines (parallel=null) carrying the
                               bare-subset Hobby/Mega odds, and 84 parallel lines
                               (parallel, print_run, odds{hobby?,mega?}, optional
                               exclusivity/note). One parallel (Fan Autographs
                               SuperFractor) carries print_run 1 and NO odds.

Rulings applied (Phase 0 report + go, 2026-12-04):
  Release 2026-12-04. sport Football / season 2026 / league NCAA / tier Standard
    (Bowman U football lineage: league NCAA; no Signature precedent -> default Standard).
  Base Cards Legends Short Prints: is_base 0 (own LC- numbering; base subset count 1).
  box_config: hobby 5/pack, 6 packs, 8 boxes/case, autos_per_box 6; mega 5/pack,
    6 packs, 20 boxes/case, no hit guarantee, notes "30 cards per box."
  topps_url https://www.topps.com/pages/2026-bowman-u-signature-football. related_links NULL.

  FOLDS (stored canonical wins; seed under the DB name so build-athletes links by
  exact (name, sport) instead of minting a duplicate):
    name: "Re'Shaun Sanford II" -> "Re'Shaun Sanford" (same player, Houston, 2026 Bowman).
    team: "Southern Mississippi" -> "Southern Miss" (stored form; avoids team-page split).
    "Appalachian State" and "Navy" are new strings, kept as printed.

  CELEBRITY role (exactly 4 Fan Autographs signers, not football players):
    Erin Andrews, Luke Combs, Mike Greenberg, Tim McGraw.
    Mike Greenberg already exists as a Football celebrity (mike-greenberg) -> exact match.
    Luke Combs / Tim McGraw exist in Baseball -> merged cross-sport via
    data/athlete-review-queue.csv (qids added by the build), same person, one page.
    (Tim Mcgraw -> Tim McGraw was already fixed in the file.)

  VERSIONS-ONLY autograph subsets: no synthetic "Base" parallel (the subset's own
  cards are the base); versions are the parallels, numbered per the file.
    Subset print runs set on exactly 4: Legends Short Prints Autographs /10,
    Fan Autographs /10, Heisman Legends Autograph Variation /10, Tom Brady tribute /5,
    each note "Numbered /N or less." Other 11 subsets print_run NULL.
    NULL-print_run parallels: Base Red, White & Blue (unnumbered, Mega only);
    Chrome Autograph Variation Refractor (unnumbered); Chrome Autograph Variation
    Red Ink Refractor (note "print run not published").
    Fan Autographs SuperFractor: print_run 1, note from file, NO odds key.

  SUBSETS (15): base 1 / autograph 8 (3 also relic) / relic 3 / booklet 0 / insert 6.
  Bo Jackson's six Ohio State rows route to bo-jackson-ohio-state via the existing
  split_by_team rule (handled in build-athletes, post-seed).

Run post-seed.ts then migrate-to-turso.ts --set 2026-bowman-u-signature-football.
Usage: python3 scripts/seed_busf_2026.py
"""
import sqlite3, os, json, re, unicodedata

DB_PATH = os.path.join(os.path.dirname(__file__), "..", "the-c-list.db")
JSONL = os.path.join(os.path.dirname(__file__), "..", "scratchpad", "busf.jsonl")
ODDS = os.path.join(os.path.dirname(__file__), "..", "scratchpad", "busfodds.jsonl")

SET_NAME = "2026 Bowman U Signature Football"
SET_SLUG = "2026-bowman-u-signature-football"
TOPPS_URL = "https://www.topps.com/pages/2026-bowman-u-signature-football"

# Folds — stored canonical wins (build-athletes matches by exact name / team strings).
NAME_FIX = {"Re'Shaun Sanford II": "Re'Shaun Sanford"}
TEAM_FIX = {"Southern Mississippi": "Southern Miss"}

CELEBRITIES = {"Erin Andrews", "Luke Combs", "Mike Greenberg", "Tim McGraw"}

BASE_SUBSETS = {"Base"}  # is_base=1 (Legends Short Prints is is_base 0 per ruling)
AUTO_RELIC = {                                   # is_autograph=1 AND is_relic=1 (3)
    "Bowman U Signature Relic Autographs",
    "Signature Legends Relic Autographs",
    "Signature Tribute Tom Brady Relic Autographs",
}
PURE_AUTO = {                                    # is_autograph=1 only (5)
    "Bowman U Signatures",
    "Base Cards Chrome Autograph Variation",
    "Base Cards Legends Short Prints Autographs",
    "Bowman U Signature Fan Autographs",
    "Heisman Legends Autograph Variation",
}
PURE_RELIC = set()                               # none relic-only
BOOKLETS = set()                                 # none
# plain inserts (no flags): Base Cards Legends Short Prints, Bowman Box Scores,
#   Bowman Signature Moments, Built Different, Heisman Legends, Pulse of the Program

# Subset (insert_set) print_run + note — set on exactly 4 subsets.
SUBSET_PR = {
    "Base Cards Legends Short Prints Autographs": 10,
    "Bowman U Signature Fan Autographs": 10,
    "Heisman Legends Autograph Variation": 10,
    "Signature Tribute Tom Brady Relic Autographs": 5,
}
SUBSET_NOTE = {
    "Base Cards Legends Short Prints Autographs": "Numbered /10 or less.",
    "Bowman U Signature Fan Autographs": "Numbered /10 or less.",
    "Heisman Legends Autograph Variation": "Numbered /10 or less.",
    "Signature Tribute Tom Brady Relic Autographs": "Numbered /5 or less.",
}

# Parallel note overrides not carried in the file (file carries only the Fan
# Autographs SuperFractor note). NULL-print_run parallels with no override render
# "Unnumbered" from the null, matching the 843 versions-only convention.
PARALLEL_NOTE = {
    ("Base Cards Chrome Autograph Variation", "Red Ink Refractor"): "print run not published",
}


def canon(name):
    name = name.strip()
    name = NAME_FIX.get(name, name)
    return unicodedata.normalize("NFC", name)


def fix_team(team):
    if team is None:
        return None
    return TEAM_FIX.get(team.strip(), team.strip())


def slugify(t):
    s = unicodedata.normalize("NFKD", t).encode("ascii", "ignore").decode("ascii")
    s = s.lower().strip()
    s = re.sub(r"[^\w\s-]", "", s)
    s = re.sub(r"[\s_]+", "-", s)
    return re.sub(r"-+", "-", s).strip("-")


def to_denom(s):
    return int(s.split(":", 1)[1].replace(",", ""))


def main():
    rows = [json.loads(l) for l in open(JSONL) if l.strip()]
    assert len(rows) == 585, f"expected 585 rows, got {len(rows)}"
    odds = [json.loads(l) for l in open(ODDS) if l.strip()]
    assert len(odds) == 93, f"expected 93 odds rows, got {len(odds)}"

    # ── derive pack_odds (hobby + mega) + parallel rows from the odds file ──
    hobby_odds, mega_odds = {}, {}
    parallel_rows = []   # (subset, parallel, print_run, exclusivity, note)
    odds_subsets = []
    for o in odds:
        sub = o["subset"]
        par = o.get("parallel")
        od = o.get("odds") or {}
        if not par:
            odds_subsets.append(sub)
            key = sub
        else:
            note = o.get("note") or PARALLEL_NOTE.get((sub, par))
            parallel_rows.append((sub, par, o.get("print_run"), o.get("exclusivity"), note))
            key = f"{sub} {par}"
        if od.get("hobby"):
            hobby_odds[key] = to_denom(od["hobby"])
        if od.get("mega"):
            mega_odds[key] = to_denom(od["mega"])
    assert len(parallel_rows) == 84, f"expected 84 parallels, got {len(parallel_rows)}"
    assert len(hobby_odds) == 91, f"expected 91 hobby keys, got {len(hobby_odds)}"
    assert len(mega_odds) == 91, f"expected 91 mega keys, got {len(mega_odds)}"

    box_config = json.dumps({
        "hobby": {"cards_per_pack": 5, "packs_per_box": 6, "boxes_per_case": 8, "autos_per_box": 6},
        "mega": {"cards_per_pack": 5, "packs_per_box": 6, "boxes_per_case": 20, "notes": "30 cards per box."},
    })
    pack_odds = json.dumps({"hobby": hobby_odds, "mega": mega_odds})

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
               VALUES (?, 'Football', '2026', 'NCAA', 'Standard', ?, 1, ?, ?, ?, ?, ?, NULL, ?)""",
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
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?)""",
                (set_id, sub,
                 1 if sub in BASE_SUBSETS else 0,
                 1 if (sub in AUTO_RELIC or sub in PURE_AUTO) else 0,
                 1 if (sub in AUTO_RELIC or sub in PURE_RELIC) else 0,
                 1 if sub in BOOKLETS else 0,
                 SUBSET_PR.get(sub),
                 SUBSET_NOTE.get(sub)),
            ).lastrowid
        print(f"Created {len(is_ids)} subsets")

        for sub in odds_subsets:
            assert sub in is_ids, f"odds subset not in checklist: {sub!r}"
        for sub, *_ in parallel_rows:
            assert sub in is_ids, f"parallel subset not in checklist: {sub!r}"

        # ── parallels ──
        for sub, par, pr, excl, note in parallel_rows:
            db.execute(
                "INSERT INTO parallels (insert_set_id, name, print_run, exclusivity, note) VALUES (?, ?, ?, ?, ?)",
                (is_ids[sub], par, pr, excl, note))

        # ── appearances (one subject per card; no co-players, no rookies) ──
        for r in rows:
            pid = goc(r["subject"])
            db.execute(
                """INSERT INTO player_appearances
                       (player_id, insert_set_id, card_number, is_rookie, team, subset_tag)
                   VALUES (?, ?, ?, 0, ?, NULL)""",
                (pid, is_ids[r["subset"]], str(r["card_number"]), fix_team(r.get("team"))),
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
        n_colink = q1("""SELECT COUNT(*) FROM appearance_co_players acp
                         JOIN player_appearances pa ON pa.id=acp.appearance_id
                         JOIN insert_sets i ON i.id=pa.insert_set_id WHERE i.set_id=?""", set_id)
        n_celeb = q1("SELECT COUNT(*) FROM players WHERE set_id=? AND subject_role='celebrity'", set_id)
        n_schools = q1("""SELECT COUNT(DISTINCT pa.team) FROM player_appearances pa
                          JOIN insert_sets i ON i.id=pa.insert_set_id WHERE i.set_id=?""", set_id)
        n_par = q1("""SELECT COUNT(*) FROM parallels p JOIN insert_sets i ON i.id=p.insert_set_id WHERE i.set_id=?""", set_id)
        n_par_null = q1("""SELECT COUNT(*) FROM parallels p JOIN insert_sets i ON i.id=p.insert_set_id
                         WHERE i.set_id=? AND p.print_run IS NULL""", set_id)
        n_par_one = q1("""SELECT COUNT(*) FROM parallels p JOIN insert_sets i ON i.id=p.insert_set_id
                         WHERE i.set_id=? AND p.print_run=1""", set_id)
        n_excl = q1("""SELECT COUNT(*) FROM parallels p JOIN insert_sets i ON i.id=p.insert_set_id
                         WHERE i.set_id=? AND p.exclusivity IS NOT NULL""", set_id)
        base_n = q1("""SELECT COUNT(*) FROM player_appearances pa JOIN insert_sets i ON i.id=pa.insert_set_id
                       WHERE i.set_id=? AND i.name='Base'""", set_id)
        po = json.loads(q1("SELECT pack_odds FROM sets WHERE id=?", set_id))
        n_hob, n_meg = len(po["hobby"]), len(po["mega"])
        # per-subset parallel counts
        EXPECT_PC = {"Base": 13, "Base Cards Legends Short Prints": 2, "Bowman Box Scores": 5,
            "Bowman Signature Moments": 5, "Built Different": 5, "Heisman Legends": 1,
            "Pulse of the Program": 5, "Bowman U Signatures": 9,
            "Base Cards Chrome Autograph Variation": 10, "Base Cards Legends Short Prints Autographs": 3,
            "Bowman U Signature Fan Autographs": 3, "Heisman Legends Autograph Variation": 3,
            "Bowman U Signature Relic Autographs": 9, "Signature Legends Relic Autographs": 6,
            "Signature Tribute Tom Brady Relic Autographs": 5}
        pc = dict(db.execute("""SELECT i.name, COUNT(p.id) FROM insert_sets i
                 LEFT JOIN parallels p ON p.insert_set_id=i.id WHERE i.set_id=? GROUP BY i.name""", (set_id,)).fetchall())

        print(f"subsets={n_sub} (base={n_base} auto={n_auto} relic={n_relic} booklet={n_bk} auto_relic={n_autorelic} insert={n_ins})")
        print(f"subset_print_runs set={n_pr} null={n_prnull}  cards={n_cards}  appearances={n_app}  players={n_players}  schools={n_schools}")
        print(f"rookie_appearances={n_rookie}  co_links={n_colink}  celebrity_players={n_celeb}")
        print(f"parallels={n_par} (null_pr={n_par_null}, one_of_one={n_par_one}, exclusivity={n_excl})")
        print(f"pack_odds hobby_keys={n_hob} mega_keys={n_meg}  Base_cards={base_n}")

        assert n_sub == 15 and (n_base, n_auto, n_relic, n_bk, n_ins) == (1, 8, 3, 0, 6), "subset-flag gate failed"
        assert n_autorelic == 3, "auto-relic gate failed (expected 3)"
        assert n_pr == 4 and n_prnull == 11, "subset print_run gate failed (4 set / 11 null)"
        assert sorted(SUBSET_PR.values()) == [5, 10, 10, 10], "subset print_run values gate"
        assert n_cards == 585, "card count gate failed"
        assert n_app == 585, "appearance count gate failed"
        assert n_players == 249, "player count gate failed (expected 249)"
        assert n_rookie == 0, "rookie gate failed (expected 0)"
        assert n_colink == 0, "co-player link gate failed (expected 0)"
        assert n_celeb == 4, "celebrity-role gate failed (expected 4)"
        assert n_schools == 85, f"school count gate failed (expected 85, got {n_schools})"
        assert n_par == 84, "parallel count gate failed (84)"
        assert n_par_null == 3, "parallel NULL print_run gate failed (3)"
        assert n_par_one == 15, "parallel one-of-one gate failed (15)"
        assert n_excl == 1, "parallel exclusivity gate failed (1 Mega)"
        assert n_hob == 91 and n_meg == 91, "pack_odds gate failed (91 hobby / 91 mega)"
        assert base_n == 100, "base card gate failed (100)"
        assert pc == EXPECT_PC, f"per-subset parallel counts gate failed: {pc}"
        # odds spot-checks
        def ck(fmt, key, exp):
            assert po[fmt].get(key) == exp, f"odds spot-check {fmt}[{key}] expected {exp}, got {po[fmt].get(key)}"
        ck("hobby", "Base Bronze", 9); ck("mega", "Base Bronze", 28)
        ck("hobby", "Base Platinum", 2623); ck("mega", "Base Platinum", 8490)
        assert "Base Red, White & Blue" not in po["hobby"] and po["mega"].get("Base Red, White & Blue") == 3, "RW&B mega-only gate"
        assert po["hobby"].get("Signature Tribute Tom Brady Relic Autographs Platinum") == 203094 \
            and "Signature Tribute Tom Brady Relic Autographs Platinum" not in po["mega"], "Tom Brady Platinum hobby-only gate"
        assert "Bowman U Signature Fan Autographs SuperFractor" not in po["hobby"] \
            and "Bowman U Signature Fan Autographs SuperFractor" not in po["mega"], "Fan SuperFractor no-key gate"
        ck("hobby", "Bowman U Signatures", 6); ck("mega", "Bowman U Signatures", 38)
        ck("hobby", "Base Cards Chrome Autograph Variation Red Ink Refractor", 307)
        ck("mega", "Signature Legends Relic Autographs Platinum", 154089)
        print("ALL LOCAL GATES PASSED.")
        print(f"DONE. set id {set_id}")
    except Exception:
        db.rollback()
        raise
    finally:
        db.close()


if __name__ == "__main__":
    main()
