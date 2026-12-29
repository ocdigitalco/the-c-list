#!/usr/bin/env python3
"""Build 2026 Topps Finest Football (local SQLite only).

One transaction. Reads scratchpad/finestfb.jsonl (998 card rows). Checklist-only:
NO parallels and NO pack_odds (both arrive later). Idempotent: aborts if slug
exists. Writes ONLY to local the-c-list.db — never Turso. athlete_id is left
NULL (post-seed / build-athletes assigns it, including the cross-sport Finest
Fans merges added to data/athlete-review-queue.csv).

Rulings (confirmed):
  A  Tier Finest (per 842), sport Football, league NFL.
  B  Base tiers Base Common / Base Uncommon / Base Rare / Base Super Rare
     (852 form), all is_base, number order.
  C  Finest Rookie Patch Autographs: is_autograph=1 + is_relic=1 (counts toward
     autos_per_box).
  D  Four box keys: hobby, fdi (case size null, no numbered_parallels_per_box),
     mega, delight ("Configuration TBA").
  E  No exclusivity labels (no parallels anyway).
  F  Gallery handled separately (re-encode + renumber), this set's files only.
Roles: eight Finest Fans role athlete; Luke Combs role celebrity (matches his
922 Bowman U Football row so his rows agree). New athletes Cushing, Driver,
Williams, Testaverde. Doug Williams printed "Doug WIlliams" kept as a subset_tag
note (931 convention). Single-format chip suppressed: formats left NULL.
"""
import sqlite3, json, sys

DB = "the-c-list.db"
SLUG = "2026-topps-finest-football"
SRC = "scratchpad/finestfb.jsonl"

# section -> flags. Autograph Relic is only Finest Rookie Patch Autographs.
AUTO_SECTIONS = {"Autograph", "Autograph Relic"}
RELIC_SUBSETS = {"Finest Rookie Patch Autographs"}

# Role overrides for cross-sport celebrity signers (Finest Fans). Only Luke Combs
# diverges from athlete, to agree with his existing celebrity rows (sets 891/912/922).
ROLE_OVERRIDE = {"Luke Combs": "celebrity"}

BOX_CONFIG = json.dumps({
    "hobby": {"cards_per_pack": 10, "packs_per_box": 6, "boxes_per_case": 8,
              "autos_per_box": 2, "notes": "MSRP $449.99."},
    "fdi": {"cards_per_pack": 10, "packs_per_box": 6, "boxes_per_case": None,
            "autos_per_box": 3,
            "notes": ("1 FDI autograph and 2 additional autographs; 2 FDI parallels "
                      "and 3 additional parallels per box. Case size not published.")},
    "mega": {"cards_per_pack": 6, "packs_per_box": 8, "boxes_per_case": 20,
             "notes": "MSRP $74.99."},
    "delight": {"cards_per_pack": None, "packs_per_box": None, "boxes_per_case": None,
                "notes": "Configuration TBA."},
})
TOPPS_URL = "https://www.topps.com/pages/topps-finest-football"
RELATED = json.dumps([{
    "url": "https://ripped.topps.com/topps-finest-football-history",
    "source": "Ripped by Topps",
    "title": "Topps Finest Football — Brand History",
    "description": "Brand history and product overview for Topps Finest Football.",
}])


def main():
    rows = [json.loads(l) for l in open(SRC, encoding="utf-8") if l.strip()]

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
        ("2026 Topps Finest Football", "Football", "2026", "NFL", "Finest",
         f"/sets/{SLUG}.jpg", None, BOX_CONFIG, "2027-01-22", SLUG, 1,
         TOPPS_URL, RELATED))
    set_id = cur.lastrowid

    # insert_sets in file order of first appearance (Base tiers in number order,
    # then inserts, then autographs, then the autograph-relic).
    order, seen = [], set()
    for r in rows:
        if r["subset"] not in seen:
            seen.add(r["subset"]); order.append((r["section"], r["subset"]))
    iset_id = {}
    for section, name in order:
        is_base = 1 if section == "Base" else 0
        is_auto = 1 if section in AUTO_SECTIONS else 0
        is_relic = 1 if name in RELIC_SUBSETS else 0
        cur.execute(
            """INSERT INTO insert_sets (set_id, name, is_autograph, is_base, is_relic,
                is_booklet, print_run) VALUES (?,?,?,?,?,0,NULL)""",
            (set_id, name, is_auto, is_base, is_relic))
        iset_id[name] = cur.lastrowid

    # players (per-set, unique by name). subject_role athlete, except Luke Combs.
    players = {}
    def get_player(name):
        if name not in players:
            role = ROLE_OVERRIDE.get(name, "athlete")
            cur.execute(
                """INSERT INTO players (set_id, name, unique_cards, total_print_run,
                    one_of_ones, insert_set_count, subject_role)
                   VALUES (?,?,0,0,0,0,?)""", (set_id, name, role))
            players[name] = cur.lastrowid
        return players[name]

    # appearances. card_number/team/is_rookie as printed; formats NULL;
    # name_as_printed -> subset_tag note (931 convention).
    nrows = 0
    for r in rows:
        pid = get_player(r["name"])
        tag = None
        if r.get("name_as_printed"):
            tag = f'printed "{r["name_as_printed"]}" on the checklist'
        cur.execute(
            """INSERT INTO player_appearances
                (player_id, insert_set_id, card_number, is_rookie, subset_tag, team, formats)
               VALUES (?,?,?,?,?,?,NULL)""",
            (pid, iset_id[r["subset"]], r["card_number"],
             1 if r.get("is_rookie") else 0, tag, r["team"]))
        nrows += 1

    db.commit()
    nflag = cur.execute(
        """SELECT COUNT(*) FROM player_appearances pa JOIN players p ON pa.player_id=p.id
           WHERE p.set_id=? AND pa.is_rookie=1""", (set_id,)).fetchone()[0]
    nbase = cur.execute(
        """SELECT COUNT(*) FROM insert_sets WHERE set_id=? AND is_base=1""", (set_id,)).fetchone()[0]
    nauto = cur.execute(
        """SELECT COUNT(*) FROM insert_sets WHERE set_id=? AND is_autograph=1""", (set_id,)).fetchone()[0]
    nrelic = cur.execute(
        """SELECT COUNT(*) FROM insert_sets WHERE set_id=? AND is_relic=1""", (set_id,)).fetchone()[0]
    npar = cur.execute(
        """SELECT COUNT(*) FROM parallels pr JOIN insert_sets i ON pr.insert_set_id=i.id
           WHERE i.set_id=?""", (set_id,)).fetchone()[0]
    print(f"set_id={set_id}  subsets={len(order)}  players={len(players)}  "
          f"appearances={nrows}  rookie_rows={nflag}  base_subsets={nbase}  "
          f"auto_subsets={nauto}  relic_subsets={nrelic}  parallels={npar}")
    db.close()


if __name__ == "__main__":
    main()
