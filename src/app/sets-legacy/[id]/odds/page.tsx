import { notFound } from "next/navigation";

// Retired route. Pack odds now live on /sets/[id]. Nothing links here and
// robots.txt already disallows /sets-legacy; return a real 404.
export default function RetiredSetsLegacyOddsPage() {
  notFound();
}
