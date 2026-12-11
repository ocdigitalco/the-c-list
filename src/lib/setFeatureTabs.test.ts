import { test } from "node:test";
import assert from "node:assert/strict";
import { featureTabFor } from "./setFeatureTabs";
import { CARD_TAB_ORDER, subsetInTab, type TabSubset } from "./subsetTabs";

const debutPatch: TabSubset = { name: "MLB Debut Patch Autographs", isBase: false, isAutograph: true, isRelic: true, isBooklet: false };
const otherAuto: TabSubset = { name: "Chrome Update Series Autographs", isBase: false, isAutograph: true, isRelic: false, isBooklet: false };

test("featureTabFor returns the Chrome Update config", () => {
  const cfg = featureTabFor("2026-topps-chrome-update-series-baseball");
  assert.ok(cfg);
  assert.equal(cfg!.label, "Debut Patches");
  assert.deepEqual(cfg!.subsetNames, ["MLB Debut Patch Autographs"]);
  assert.equal(cfg!.images.length, 9);
  assert.ok(cfg!.images.every((i) => i.subject.length > 0 && i.file.length > 0));
  // McGonigle's image reuses the set cover (gallery copy was a cover byte-dup).
  assert.equal(cfg!.images[0].subject, "Kevin McGonigle");
  assert.equal(cfg!.images[0].file, "/sets/2026-topps-chrome-update-series-baseball.jpg");
});

test("featureTabFor returns null for sets without a config", () => {
  assert.equal(featureTabFor(null), null);
  assert.equal(featureTabFor(undefined), null);
  assert.equal(featureTabFor("2026-topps-chrome-baseball"), null);
});

test("without exclusion the configured subset is in its default (Autograph) tab", () => {
  assert.equal(subsetInTab(debutPatch, "Autograph Cards"), true);
});

test("a configured subset leaves its default tab and appears in no card tab", () => {
  const excl = new Set(["MLB Debut Patch Autographs"]);
  assert.equal(subsetInTab(debutPatch, "Autograph Cards", excl), false);
  // It is removed from EVERY card tab, so no card renders twice.
  for (const t of CARD_TAB_ORDER) assert.equal(subsetInTab(debutPatch, t, excl), false);
});

test("a set without a featured config is unchanged (no exclusion applied)", () => {
  // other autograph subsets stay in the Autograph tab even when an exclusion set
  // is present for a different subset.
  const excl = new Set(["MLB Debut Patch Autographs"]);
  assert.equal(subsetInTab(otherAuto, "Autograph Cards", excl), true);
  // And with no exclusion set at all, membership is the plain flag rule.
  assert.equal(subsetInTab(otherAuto, "Autograph Cards"), true);
  assert.equal(subsetInTab(otherAuto, "Base Cards"), false);
});
