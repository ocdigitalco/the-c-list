// Phone-only (<1180) tab-switch scroll reset, shared by the set, per-set athlete
// and per-set team clients. When a tab is selected while the content has already
// scrolled up under the sticky bars, snap the start of the new tab's content to
// sit directly below them (app bar + tab bar), with the tab bar stuck. If the
// page is still scrolled above that point (tab bar not yet stuck), do nothing.
//
// Geometry only — the offset is the shared --appbar-h variable plus the tab bar's
// measured height; no hardcoded pixel offsets, no layout chosen by viewport. The
// real scroller is .v2-root (its overflow-y:auto container). Instant, not animated.
const MOBILE_MAX = 1180;

export function snapTabContentBelowSticky(
  tablist: HTMLElement | null,
  content: HTMLElement | null,
): void {
  if (!tablist || !content) return;
  if (typeof window === "undefined" || window.innerWidth >= MOBILE_MAX) return;

  const scroller = tablist.closest<HTMLElement>(".v2-root");
  if (!scroller) return;

  // Offset = app bar height (shared CSS var, inherited by the tab bar) + the tab
  // bar's own height when stuck.
  const appbarH = parseFloat(getComputedStyle(tablist).getPropertyValue("--appbar-h")) || 0;
  const stickyH = appbarH + tablist.getBoundingClientRect().height;

  // Top of the tab content's padding box (the first content row) in scroller
  // coordinates, independent of which tab is active (the content container does
  // not move when the tab changes).
  const padTop = parseFloat(getComputedStyle(content).paddingTop) || 0;
  const contentTop =
    content.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
  const target = contentTop + padTop - stickyH;

  // Only snap when we've scrolled past the target (bars stuck); never scroll up
  // from above it, and never on initial load.
  if (scroller.scrollTop > target + 0.5) {
    scroller.scrollTop = Math.max(0, target);
  }
}
