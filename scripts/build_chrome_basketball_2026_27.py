#!/usr/bin/env python3
"""Build 2026-27 Topps Chrome Basketball (local SQLite only).

One transaction. Reads scratchpad/chromebk.jsonl (1,463 card rows). Checklist-only:
NO parallels and NO pack_odds (both arrive later). Idempotent: aborts if slug
exists. Writes ONLY to local the-c-list.db — never Turso. athlete_id is left
NULL (post-seed / build-athletes assigns it).

Rulings (confirmed by Tyler):
  A  Tier Chrome, sport Basketball, league NBA.
  B  Base as printed: Base Cards I / II / III, all is_base=1.
  B2 Both variation subsets (1996-97 Topps Chrome Basketball Variation,
     Base Cards Image Variation) is_base=1, matching set 866.
  C  Variations keep base card numbers; buyback autographs keep 1996-97 numbers.
  D  Gold Logoman = relic; Gold Logoman II = autograph + relic. print_run NULL,
     insert_sets.notes = "print run not published".
  E  Box keys hobby, jumbo, fdi.
  F  Printed name variants map to the stored canonical; the printed form is noted
     on the divergent appearance via subset_tag (931 convention). Gary Payton and
     Gary Payton II stay separate (no mapping).
  F2 Christian Anderson Jr. -> stored "Christian Anderson" (verified: stored rows
     are Texas Tech, file is a 2026-27 Charlotte Hornets rookie -> same person).
     "Christian Anderson Jr." recorded as the printed form via subset_tag.
  G  Images handled separately (rename + dedup + re-encode), this set's files only.
  G2 Phil Knight role celebrity (page person); Larry O'Brien Trophy role character.
New athletes (9) role athlete. St. Louis Hawks / Vancouver Grizzlies as printed.
Single checklist with no per-card format data -> player_appearances.formats NULL.
"""
import sqlite3, json, sys

DB = "the-c-list.db"
SLUG = "2026-27-topps-chrome-basketball"
SRC = "scratchpad/chromebk.jsonl"

AUTO_SECTIONS = {"Autograph", "Autograph Relic"}
RELIC_SECTIONS = {"Relic", "Autograph Relic"}
# Ruling B2: the two variation subsets are flagged is_base even though the file
# lists them under the Insert section.
VARIATION_IS_BASE = {
    "1996-97 Topps Chrome Basketball Variation",
    "Base Cards Image Variation",
}
# Ruling D: print run not published on the two Logoman subsets.
LOGOMAN_NOTE = {"Gold Logoman", "Gold Logoman II"}

# Ruling F / F2: printed form (file) -> stored canonical name. The printed form is
# recorded on each divergent appearance via subset_tag.
NAME_CANONICAL = {
    "Alperen Sengun": "Alperen Şengün",      # Şengün
    "Goran Dragic": "Goran Dragć",                # Dragić
    "Kristaps Porzingis": "Kristaps Porziņģis",  # Porziņģis
    "Manu Ginobili": "Manu Ginóbili",             # Ginóbili
    "Peja Stojakovic": "Peja Stojaković",         # Stojaković
    "Zach Lavine": "Zach LaVine",
    "Bobby Portis Jr.": "Bobby Portis",
    "Dereck Lively": "Dereck Lively II",
    "JR Smith": "J.R. Smith",
    "Karim López": "Karim Lopez",                 # López -> Lopez (stored wins)
    "Christian Anderson Jr.": "Christian Anderson",
}

# Ruling G2 + new-athlete roles. Everyone else defaults to athlete.
ROLE_OVERRIDE = {
    "Phil Knight": "celebrity",
    "Larry O'Brien Trophy": "character",
}

BOX_CONFIG = json.dumps({
    "hobby": {"cards_per_pack": 4, "packs_per_box": 20, "boxes_per_case": 12,
              "autos_per_box": 1},
    "jumbo": {"cards_per_pack": 11, "packs_per_box": 12, "boxes_per_case": 8,
              "autos_per_box": 2},
    "fdi": {"cards_per_pack": 11, "packs_per_box": 12, "boxes_per_case": 8,
            "autos_per_box": 3, "numbered_parallels_per_box": 2,
            "notes": ("1 FDI autograph (/18 or /13) and 2 additional autographs; "
                      "2 FDI Refractor parallels (/13 or /8).")},
})
TOPPS_URL = "https://www.topps.com/pages/topps-chrome-basketball"


def main():
    rows = [json.loads(l) for l in open(SRC, encoding="utf-8") if l.strip()]

    db = sqlite3.connect(DB)
    db.execute("PRAGMA foreign_keys=OFF")
    cur = db.cursor()
    if cur.execute("SELECT id FROM sets WHERE slug=?", (SLUG,)).fetchone():
        sys.exit("ABORT: set already exists")

    cur.execute(
        """INSERT INTO sets (name, sport, season, league, tier, sample_image_url,
            pack_odds, box_config, release_date, slug, is_visible, created_at, topps_url)
           VALUES (?,?,?,?,?,?,?,?,?,?,?,datetime('now'),?)""",
        ("2026-27 Topps Chrome Basketball", "Basketball", "2026-27", "NBA", "Chrome",
         f"/sets/{SLUG}.jpg", None, BOX_CONFIG, "2027-01-28", SLUG, 1, TOPPS_URL))
    set_id = cur.lastrowid

    # insert_sets in file order of first appearance.
    order, seen = [], set()
    for r in rows:
        if r["subset"] not in seen:
            seen.add(r["subset"]); order.append((r["section"], r["subset"]))
    iset_id = {}
    for section, name in order:
        is_base = 1 if (section == "Base" or name in VARIATION_IS_BASE) else 0
        is_auto = 1 if section in AUTO_SECTIONS else 0
        is_relic = 1 if section in RELIC_SECTIONS else 0
        note = "print run not published" if name in LOGOMAN_NOTE else None
        cur.execute(
            """INSERT INTO insert_sets (set_id, name, is_autograph, is_base, is_relic,
                is_booklet, print_run, notes) VALUES (?,?,?,?,?,0,NULL,?)""",
            (set_id, name, is_auto, is_base, is_relic, note))
        iset_id[name] = cur.lastrowid

    # players (per-set, unique by CANONICAL name).
    players = {}
    def get_player(canon):
        if canon not in players:
            role = ROLE_OVERRIDE.get(canon, "athlete")
            cur.execute(
                """INSERT INTO players (set_id, name, unique_cards, total_print_run,
                    one_of_ones, insert_set_count, subject_role)
                   VALUES (?,?,0,0,0,0,?)""", (set_id, canon, role))
            players[canon] = cur.lastrowid
        return players[canon]

    # appearances. card_number/team/is_rookie as printed; formats NULL.
    # subset_tag: printed form when the file string differs from the canonical.
    nrows = 0
    for r in rows:
        raw = r["name"]
        canon = NAME_CANONICAL.get(raw, raw)
        pid = get_player(canon)
        tag = None
        if raw != canon:
            tag = f'printed "{raw}" on the checklist'
        cur.execute(
            """INSERT INTO player_appearances
                (player_id, insert_set_id, card_number, is_rookie, subset_tag, team, formats)
               VALUES (?,?,?,?,?,?,NULL)""",
            (pid, iset_id[r["subset"]], r["card_number"],
             1 if r.get("is_rookie") else 0, tag, r["team"]))
        nrows += 1

    db.commit()
    # summary
    def c(q, *a): return cur.execute(q, a).fetchone()[0]
    nflag = c("""SELECT COUNT(*) FROM player_appearances pa JOIN players p ON pa.player_id=p.id
               WHERE p.set_id=? AND pa.is_rookie=1""", set_id)
    nbase = c("SELECT COUNT(*) FROM insert_sets WHERE set_id=? AND is_base=1", set_id)
    nauto = c("SELECT COUNT(*) FROM insert_sets WHERE set_id=? AND is_autograph=1", set_id)
    nrelic = c("SELECT COUNT(*) FROM insert_sets WHERE set_id=? AND is_relic=1", set_id)
    npar = c("""SELECT COUNT(*) FROM parallels pr JOIN insert_sets i ON pr.insert_set_id=i.id
               WHERE i.set_id=?""", set_id)
    ntag = c("""SELECT COUNT(*) FROM player_appearances pa JOIN players p ON pa.player_id=p.id
               WHERE p.set_id=? AND pa.subset_tag IS NOT NULL""", set_id)
    print(f"set_id={set_id}  subsets={len(order)}  players={len(players)}  "
          f"appearances={nrows}  rookie_rows={nflag}  base_subsets={nbase}  "
          f"auto_subsets={nauto}  relic_subsets={nrelic}  parallels={npar}  "
          f"printed_notes={ntag}")
    db.close()


if __name__ == "__main__":
    main()
