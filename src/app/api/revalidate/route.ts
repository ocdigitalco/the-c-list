import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

// The concrete paths a { setSlug } request revalidates: the set page plus the
// indexes that list it. All are already-resolved URLs.
export function setPathsFor(setSlug: string): string[] {
  return ["/", "/checklists", "/articles", `/sets/${setSlug}`];
}

// Revalidate each concrete path with the SINGLE-ARGUMENT form of revalidatePath.
// These are resolved URLs, not route patterns: a type arg ("page"/"layout") is
// for a bracketed pattern like "/sets/[id]" and silently fails to purge a
// resolved URL of a dynamic route (it returns without throwing but never busts
// the CDN entry — the bug that left set pages stale). The revalidate fn is
// injectable so this is unit-testable; production uses the real revalidatePath.
export function revalidateSetPaths(
  setSlug: string,
  revalidate: (path: string) => void = revalidatePath,
): string[] {
  const done: string[] = [];
  for (const path of setPathsFor(setSlug)) {
    try {
      revalidate(path);
      done.push(path);
    } catch (err) {
      console.error(`Failed to revalidate ${path}:`, err);
    }
  }
  return done;
}

export async function POST(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  const expectedSecret = process.env.REVALIDATE_SECRET;

  if (!expectedSecret) {
    return NextResponse.json({ error: "REVALIDATE_SECRET not configured" }, { status: 500 });
  }

  if (authHeader !== `Bearer ${expectedSecret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => ({}));
  const paths: string[] = Array.isArray(body.paths) ? body.paths : [];
  const setSlug: string | undefined = body.setSlug;

  if (paths.length === 0 && !setSlug) {
    return NextResponse.json({ error: "Must provide either paths array or setSlug" }, { status: 400 });
  }

  // NB: a path appearing in `revalidated` means only that revalidatePath() did
  // not throw for it — it is NOT proof the CDN entry was purged. Confirm a real
  // purge via the x-vercel-cache header (REVALIDATED/STALE), not this 200 body.
  const revalidated: string[] = [];

  for (const path of paths) {
    try {
      revalidatePath(path);
      revalidated.push(path);
    } catch (err) {
      console.error(`Failed to revalidate ${path}:`, err);
    }
  }

  if (setSlug) {
    revalidated.push(...revalidateSetPaths(setSlug));
  }

  return NextResponse.json({ revalidated, timestamp: new Date().toISOString() });
}
