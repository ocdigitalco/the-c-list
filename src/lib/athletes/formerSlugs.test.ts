import { test } from "node:test";
import assert from "node:assert/strict";
import {
  athleteKebab,
  deriveFormerSlugs,
  assertNoFormerSlugClash,
  formerSlugHref,
  type DeriveAthleteRow,
} from "./formerSlugs";

test("athleteKebab strips periods/diacritics and folds Cyrillic ё", () => {
  assert.equal(athleteKebab("C.J. Kayfus"), "cj-kayfus");
  assert.equal(athleteKebab("Adolis García"), "adolis-garcia");
  assert.equal(athleteKebab("Egor Dёmin"), "egor-demin");
});

test("formerSlugHref maps a recorded former slug to the canonical route, null otherwise", () => {
  // Seeded, stable entry (the merge that motivated this feature).
  assert.equal(formerSlugHref("cj-kayfus-baseball"), "/athletes/cj-kayfus");
  assert.equal(formerSlugHref("vladimir-guerrero-sr"), "/athletes/vladimir-guerrero");
  // A live canonical slug is NOT a former slug (served directly, no redirect).
  assert.equal(formerSlugHref("cj-kayfus"), null);
  assert.equal(formerSlugHref("not-a-real-slug-xyz"), null);
});

test("deriveFormerSlugs: kebab collision yields the <slug>-<sport> form", () => {
  const athletes: DeriveAthleteRow[] = [
    { slug: "cj-kayfus", name: "C.J. Kayfus", sport: "Baseball", pageKind: "player", aliases: ["C.J. Kayfus", "CJ Kayfus"] },
  ];
  const out = deriveFormerSlugs(athletes);
  assert.deepEqual(out, [{ oldSlug: "cj-kayfus-baseball", canonicalSlug: "cj-kayfus", pageKind: "player", reason: "merge-collision" }]);
});

test("deriveFormerSlugs: a distinct absorbed spelling yields its own kebab slug", () => {
  const athletes: DeriveAthleteRow[] = [
    { slug: "vladimir-guerrero", name: "Vladimir Guerrero", sport: "Baseball", pageKind: "player", aliases: ["Vladimir Guerrero", "Vladimir Guerrero Sr."] },
  ];
  const out = deriveFormerSlugs(athletes);
  assert.deepEqual(out, [{ oldSlug: "vladimir-guerrero-sr", canonicalSlug: "vladimir-guerrero", pageKind: "player", reason: "absorbed-spelling" }]);
});

test("deriveFormerSlugs: a singleton athlete produces no former slugs", () => {
  const out = deriveFormerSlugs([{ slug: "solo", name: "Solo", sport: "Baseball", pageKind: "player", aliases: ["Solo"] }]);
  assert.deepEqual(out, []);
});

test("deriveFormerSlugs: a candidate owned by a different live athlete is dropped", () => {
  const athletes: DeriveAthleteRow[] = [
    // Two "Will Smith" spellings collide → would propose "will-smith-entertainment"…
    { slug: "will-smith", name: "Will Smith", sport: "Entertainment", pageKind: "person", aliases: ["Will Smith", "will smith"] },
    // …but that slug is a DIFFERENT real athlete, so it must not be redirected.
    { slug: "will-smith-entertainment", name: "Will Smith", sport: "Entertainment", pageKind: "person", aliases: ["Will Smith"] },
  ];
  const out = deriveFormerSlugs(athletes);
  assert.equal(out.find((f) => f.oldSlug === "will-smith-entertainment"), undefined);
});

test("deriveFormerSlugs: the same old slug from two canonicals is ambiguous and dropped", () => {
  const athletes: DeriveAthleteRow[] = [
    { slug: "e1", name: "Ethan One", sport: "Baseball", pageKind: "player", aliases: ["Ethan One", "Zed"] },
    { slug: "f1", name: "Fiona One", sport: "Baseball", pageKind: "player", aliases: ["Fiona One", "Zed"] },
  ];
  const out = deriveFormerSlugs(athletes);
  assert.equal(out.find((f) => f.oldSlug === "zed"), undefined);
});

test("assertNoFormerSlugClash throws when a former slug is now a live canonical", () => {
  assert.throws(() => assertNoFormerSlugClash(["cj-kayfus-baseball"], new Set(["cj-kayfus-baseball", "cj-kayfus"])), /clash/i);
  assert.doesNotThrow(() => assertNoFormerSlugClash(["cj-kayfus-baseball"], new Set(["cj-kayfus"])));
});
