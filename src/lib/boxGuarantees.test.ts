import { test } from "node:test";
import assert from "node:assert/strict";
import {
  READ_BOX_GUARANTEE_KEYS,
  findUnreadBoxGuaranteeKeys,
} from "./boxGuarantees";

test("read list is exactly the eight keys the app reads", () => {
  assert.deepEqual([...READ_BOX_GUARANTEE_KEYS].sort(), [
    "autos_or_auto_relics_per_box",
    "autos_or_memorabilia_per_box",
    "autos_or_relics_per_box",
    "autos_per_box",
    "memorabilia_per_box",
    "nba_autos_per_box",
    "ncaa_autos_per_box",
    "relics_per_box",
  ]);
});

test("clean single-format config (autos_per_box + relics_per_box) has no unread keys", () => {
  const cfg = { cards_per_pack: 8, packs_per_box: 1, boxes_per_case: 8, autos_per_box: 2, relics_per_box: 1 };
  assert.deepEqual(findUnreadBoxGuaranteeKeys(cfg), []);
});

test("flags a dead autograph key (autographs_per_box)", () => {
  const cfg = { autographs_per_box: 1, autograph_relics_per_box: 1, memorabilia_per_box: 1 };
  const found = findUnreadBoxGuaranteeKeys(cfg);
  assert.deepEqual(found.map((u) => u.key).sort(), ["autograph_relics_per_box", "autographs_per_box"]);
  // memorabilia_per_box IS read, so it is not flagged
  assert.ok(!found.some((u) => u.key === "memorabilia_per_box"));
});

test("flags a patch key and reports its format and value", () => {
  const cfg = {
    hobby: { autos_or_auto_relics_per_box: 3 },
    first_day_issue: { autos_or_auto_relics_per_box: 3, fdi_exclusive_rookie_patch_autos_per_box: 1 },
  };
  const found = findUnreadBoxGuaranteeKeys(cfg);
  assert.equal(found.length, 1);
  assert.deepEqual(found[0], { format: "first_day_issue", key: "fdi_exclusive_rookie_patch_autos_per_box", value: 1 });
});

test("does NOT flag descriptive per-box keys (parallels / inserts / refractors / base)", () => {
  const cfg = {
    autos_per_box: 2,
    base_refractors_per_box: 5,
    numbered_parallels_per_box: 4,
    inserts_per_box: 4,
    base_cards_per_box: 3,
    ring_parallels_per_box: 1,
  };
  assert.deepEqual(findUnreadBoxGuaranteeKeys(cfg), []);
});

test("accepts a JSON string and a null/absent config", () => {
  assert.deepEqual(
    findUnreadBoxGuaranteeKeys(JSON.stringify({ hobby: { auto_relics_per_box: 1 } })),
    [{ format: "hobby", key: "auto_relics_per_box", value: 1 }]
  );
  assert.deepEqual(findUnreadBoxGuaranteeKeys(null), []);
  assert.deepEqual(findUnreadBoxGuaranteeKeys(undefined), []);
});
