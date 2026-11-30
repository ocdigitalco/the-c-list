import { test } from "node:test";
import assert from "node:assert/strict";
import { soldCompsNotice } from "./soldComps";

const NOW = new Date("2026-11-29T12:00:00Z");
const GRACE = 3;

test("future release → names the grace window after release", () => {
  const text = soldCompsNotice({ enabled: true, releaseDate: "2026-12-23", now: NOW, graceDays: GRACE });
  assert.equal(text, "Sold prices turn on Dec 26, 3 days after release.");
});

test("released but still inside the grace window → softer wording", () => {
  // Released yesterday; available = 2026-12-01, still > now → gated, but release is past.
  const text = soldCompsNotice({ enabled: true, releaseDate: "2026-11-28", now: NOW, graceDays: GRACE });
  assert.equal(text, "Sold prices turn on Dec 1. eBay needs a few days of sales first.");
});

test("no release date → null", () => {
  assert.equal(soldCompsNotice({ enabled: true, releaseDate: null, now: NOW, graceDays: GRACE }), null);
});

test("feature flag off → null", () => {
  assert.equal(soldCompsNotice({ enabled: false, releaseDate: "2026-12-23", now: NOW, graceDays: GRACE }), null);
});

test("already past the grace window → null (sellable, no notice)", () => {
  assert.equal(soldCompsNotice({ enabled: true, releaseDate: "2026-01-01", now: NOW, graceDays: GRACE }), null);
});

test("grace value is not hardcoded (grace 1 → singular day)", () => {
  const text = soldCompsNotice({ enabled: true, releaseDate: "2026-12-23", now: NOW, graceDays: 1 });
  assert.equal(text, "Sold prices turn on Dec 24, 1 day after release.");
});
