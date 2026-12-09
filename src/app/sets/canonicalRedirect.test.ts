import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { redirect, permanentRedirect } from "next/navigation";

// src/ root, resolved relative to this file (src/app/sets/…).
const SRC = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

// Next encodes the redirect status in the thrown error's digest:
//   NEXT_REDIRECT;<type>;<url>;<status>;
function redirectStatus(fn: (url: string) => never, url: string): number {
  try {
    fn(url);
  } catch (e) {
    const digest = (e as { digest?: string }).digest ?? "";
    const parts = digest.split(";");
    assert.equal(parts[0], "NEXT_REDIRECT", `not a redirect error: ${digest}`);
    return Number(parts[3]);
  }
  throw new Error("expected the redirect helper to throw");
}

// A non-canonical address (numeric set id) forwarding to the page's permanent
// canonical address (the slug URL) must answer 308, not the default 307, so
// search engines consolidate on the slug. permanentRedirect() is what makes it
// permanent; redirect() stays temporary.
test("permanentRedirect emits 308, redirect emits 307", () => {
  assert.equal(redirectStatus(permanentRedirect, "/sets/some-slug"), 308);
  assert.equal(redirectStatus(redirect, "/sets/some-slug"), 307);
});

// Regression guard: every numeric-id → slug canonical redirect (and the moved
// glossary page) must use permanentRedirect(), and no temporary redirect() call
// may remain in these files. A lowercase `redirect(` not preceded by a letter
// is the temporary helper; `permanentRedirect(` is excluded by the lookbehind.
const PERMANENT_REDIRECT_FILES = [
  "app/sets/[id]/page.tsx",
  "app/sets/[id]/team/[teamSlug]/page.tsx",
  "app/sets/[id]/athlete/[athleteId]/page.tsx",
  "app/glossary/page.tsx",
];

for (const rel of PERMANENT_REDIRECT_FILES) {
  test(`${rel} uses permanentRedirect and no temporary redirect()`, () => {
    const src = readFileSync(join(SRC, rel), "utf8");
    assert.match(src, /permanentRedirect\s*\(/, `${rel} must call permanentRedirect()`);
    assert.doesNotMatch(
      src,
      /(?<![A-Za-z])redirect\s*\(/,
      `${rel} must not issue a temporary redirect() — use permanentRedirect()`
    );
  });
}
