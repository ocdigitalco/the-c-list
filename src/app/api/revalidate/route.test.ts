import { test } from "node:test";
import assert from "node:assert/strict";
import { revalidateSetPaths, setPathsFor } from "./route";

const FOUR = ["/", "/checklists", "/articles", "/sets/2026-topps-royalty-ufc"];

test("setSlug branch revalidates exactly the four concrete paths, in order", () => {
  const seen: string[] = [];
  const done = revalidateSetPaths("2026-topps-royalty-ufc", (p) => seen.push(p));
  assert.deepEqual(seen, FOUR);
  assert.deepEqual(done, FOUR);
});

test("each revalidatePath call gets a SINGLE argument — never a type (\"page\"/\"layout\")", () => {
  // A type arg with a resolved URL silently fails to purge a dynamic route, so the
  // helper must call revalidatePath(path) with exactly one argument every time.
  const argCounts: number[] = [];
  const spy = (...args: unknown[]) => { argCounts.push(args.length); };
  revalidateSetPaths("some-set", spy as unknown as (p: string) => void);
  assert.equal(argCounts.length, 4);
  for (const n of argCounts) {
    assert.equal(n, 1, "revalidatePath must be called with one argument (a concrete URL), never a type");
  }
});

test("a throwing revalidate is swallowed and that path is omitted from the result", () => {
  const done = revalidateSetPaths("x", (p) => { if (p === "/checklists") throw new Error("boom"); });
  assert.deepEqual(done, ["/", "/articles", "/sets/x"]);
});

test("setPathsFor builds the set page plus the indexes that list it", () => {
  assert.deepEqual(setPathsFor("foo"), ["/", "/checklists", "/articles", "/sets/foo"]);
});
