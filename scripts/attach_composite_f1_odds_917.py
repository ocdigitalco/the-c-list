#!/usr/bin/env python3
"""Attach pack odds, parallels and release date to set 917
(2026 Topps Composite Formula 1). Writes ONLY local the-c-list.db, one
transaction. No card rows added, removed or renamed. Aborts if 917 already
carries parallels or pack_odds. Odds stored as "1:X" strings per set 878.

Data (loaded from disk, never transcribed):
  scratchpad/compositeodds.jsonl    206 sheet lines
  scratchpad/compositesubsets.jsonl  32 card types + parallels

Rulings (Tyler, GO):
  A  Base Chrome Black Refractor /199, base unnumbered; Gilded Collection
     Refractor /99 -- taken as-published in the files.
  B  Value Box key value_blaster (existing box_config kept as is).
  C  The Grail G-2/G-5/G-8 figures -> subset notes, both boxes; no odds key.
  D  Exclusivity Hobby on the five hobby-exclusive card types; none on
     Base - Topps Chrome Black or Base - Topps Midnight. (Falls out of the
     odds-presence rule: every parallel on those five types is hobby-only.)
  E  Release date 2026-12-29.
  Odds "1:X" strings. 14 unnumbered parallels note "unnumbered". FoilFractor
  spelling as in the file. Parallel box labels per 878: "Value Blaster" on the
  5 value-only parallels, "Hobby" on the hobby-only ones; both-box -> NULL.
"""
import json, os, sqlite3

ROOT = "/Users/tyler/Documents/Development/the-c-list"
DB = os.path.join(ROOT, "the-c-list.db")
SET_ID = 917
RELEASE = "2026-12-29"

# FILE card type -> STORED insert_set name (stored names win).
MAP = {
    "Base Paddock Pass": "Base - Paddock Pass",
    "Base Paddock Pass Chrome": "Base - Paddock Pass Chrome",
    "Base Chrome Black": "Base - Topps Chrome Black",
    "Base Allen & Ginter": "Base - Allen & Ginter",
    "Base Cosmic Chrome": "Base - Topps Cosmic Chrome",
    "Base Midnight Chrome": "Base - Topps Midnight",
    "Base World On Wheels": "Base - World on Wheels",
    "Base Resurgence Chrome": "Base - Resurgence",
    "Base Paddock Pass Autographs": "Paddock Pass Autographs",
    "Base Chrome Black Autographs": "Topps Chrome Black Autographs",
    "Base Allen & Ginter Autographs": "Allen & Ginter Autographs",
    "Gilded Autographs Chrome": "Gilded Autographs",
    "Composite Swatch Autographs Vertical": "Composite Swatch Autographs",
    "Allen & Ginter Relics": "Allen & Ginter Relics",
    "Paddock Pass Grand Slam Relics": "Grand Slam Relics",
    "Paddock Pass Push the Limits Relics": "Push the Limits Relics",
    "Paddock Pass Top Crop Relics": "Top Crop Relics",
    "Chrome Black Nocturnal": "Chrome Black Nocturnal",
    "Cosmic Chrome Launched Into Orbit": "Cosmic Launched Into Orbit",
    "Gilded Collection Chrome": "Gilded Collection",
    "Heritage F1 Flashbacks": "Heritage F1 Flashbacks",
    "Home Track": "Home Track",
    "Home Track Paper Variation": "Home Track Paper Variation",
    "Midnight Lunar Legends": "Midnight Lunar Legends",
    "Paddock Pass Late Brakers": "Late Brakers",
    "Paddock Pass Risk Takers": "Risk Takers",
    "Paddock Pass Triumvirates Podiums": "Triumvirates Podiums",
    "Paddock Pass Triumvirates Teams": "Triumvirates Teams",
    "Resurgence Circuit Breakers Chrome": "Resurgence Circuit Breakers",
    "Resurgence Retro Vision Chrome": "Resurgence Retro Vision",
    "Resurgence Voltaic Chrome": "Resurgence Voltaic",
    "The Grail": "The Grail",
}


def load(p):
    out = []
    with open(os.path.join(ROOT, p)) as f:
        for ln in f:
            ln = ln.strip()
            if ln:
                out.append(json.loads(ln))
    return out


def commafy(odds_str):
    # "1:14764" -> "1:14,764" for readable prose (notes only).
    if ":" not in odds_str:
        return odds_str
    a, b = odds_str.split(":", 1)
    try:
        return f"{a}:{int(b):,}"
    except ValueError:
        return odds_str


def main():
    odds = load("scratchpad/compositeodds.jsonl")
    subs = load("scratchpad/compositesubsets.jsonl")

    con = sqlite3.connect(DB)
    con.execute("PRAGMA foreign_keys=OFF")
    cur = con.cursor()
    try:
        # ---- guards ----------------------------------------------------
        assert cur.execute("SELECT COUNT(*) FROM sets WHERE id=?", (SET_ID,)).fetchone()[0] == 1, \
            "ABORT: set 917 not found"
        pc = cur.execute(
            "SELECT COUNT(*) FROM parallels pr JOIN insert_sets i ON pr.insert_set_id=i.id WHERE i.set_id=?",
            (SET_ID,)).fetchone()[0]
        assert pc == 0, f"ABORT: 917 already has {pc} parallels"
        assert cur.execute("SELECT pack_odds FROM sets WHERE id=?", (SET_ID,)).fetchone()[0] is None, \
            "ABORT: 917 already has pack_odds"

        name2id = {n: i for i, n in cur.execute(
            "SELECT id,name FROM insert_sets WHERE set_id=?", (SET_ID,))}
        for s in subs:
            assert s["subset"] in MAP, f"unmapped file subset {s['subset']!r}"
            assert MAP[s["subset"]] in name2id, f"stored name missing {MAP[s['subset']]!r}"

        # odds index by (file_subset, parallel|None, card|None)
        oidx = {(o["subset"], o.get("parallel"), o.get("card_number")): o for o in odds}

        card_rows_before = cur.execute(
            "SELECT COUNT(*) FROM player_appearances pa JOIN players p ON pa.player_id=p.id WHERE p.set_id=?",
            (SET_ID,)).fetchone()[0]

        # ---- parallels -------------------------------------------------
        par_rows = hobby_lbl = vb_lbl = unnum = numbered = 0
        per_subset = {}
        for s in subs:
            isid = name2id[MAP[s["subset"]]]
            for p in s["parallels"]:
                o = oidx.get((s["subset"], p["name"], None))
                assert o is not None, f"no odds line for {s['subset']} / {p['name']}"
                h, v = o.get("hobby"), o.get("value")
                assert h or v, f"parallel with no odds figure: {s['subset']} / {p['name']}"
                if h and not v:
                    excl = "Hobby"; hobby_lbl += 1
                elif v and not h:
                    excl = "Value Blaster"; vb_lbl += 1
                else:
                    excl = None
                if p["print_run"] is None:
                    note = "unnumbered"; unnum += 1
                else:
                    note = None; numbered += 1
                cur.execute(
                    "INSERT INTO parallels (insert_set_id,name,print_run,exclusivity,note) VALUES (?,?,?,?,?)",
                    (isid, p["name"], p["print_run"], excl, note))
                par_rows += 1
                per_subset[s["subset"]] = per_subset.get(s["subset"], 0) + 1

        # ---- pack_odds -------------------------------------------------
        hobby, vb = {}, {}
        grail = []
        for o in odds:
            if o.get("card_number") is not None:
                grail.append(o)
                continue
            stored = MAP[o["subset"]]
            key = stored if o.get("parallel") is None else f"{stored} {o['parallel']}"
            if o.get("hobby") is not None:
                assert key not in hobby, f"dup hobby key {key!r}"
                hobby[key] = o["hobby"]
            if o.get("value") is not None:
                assert key not in vb, f"dup value key {key!r}"
                vb[key] = o["value"]
        pack_odds = {"hobby": hobby, "value_blaster": vb}

        # ---- The Grail per-card notes (ruling C) -----------------------
        grail.sort(key=lambda o: o["card_number"])
        parts = [f"{o['card_number']}: {commafy(o['hobby'])} Hobby / {commafy(o['value'])} Value Blaster"
                 for o in grail]
        grail_note = "Per-card pull odds — " + "; ".join(parts) + "."
        cur.execute("UPDATE insert_sets SET notes=? WHERE id=?", (grail_note, name2id["The Grail"]))

        # ---- set release + pack_odds (box_config untouched) ------------
        cur.execute("UPDATE sets SET release_date=?, pack_odds=? WHERE id=?",
                    (RELEASE, json.dumps(pack_odds, ensure_ascii=False), SET_ID))

        card_rows_after = cur.execute(
            "SELECT COUNT(*) FROM player_appearances pa JOIN players p ON pa.player_id=p.id WHERE p.set_id=?",
            (SET_ID,)).fetchone()[0]
        assert card_rows_before == card_rows_after, "ABORT: card row count changed"

        con.commit()
    except Exception:
        con.rollback()
        raise
    finally:
        con.close()

    print("=== BUILD COMPLETE (local SQLite, committed) ===")
    print(f"parallels inserted:      {par_rows}  (numbered {numbered}, unnumbered {unnum})")
    print(f"  exclusivity Hobby:     {hobby_lbl}")
    print(f"  exclusivity Value Blaster: {vb_lbl}")
    print(f"  both-box (NULL):       {par_rows - hobby_lbl - vb_lbl}")
    print(f"pack_odds hobby keys:    {len(hobby)}")
    print(f"pack_odds value_blaster: {len(vb)}")
    print(f"The Grail note:          {grail_note}")
    print(f"card rows before/after:  {card_rows_before}/{card_rows_after}")


if __name__ == "__main__":
    main()
