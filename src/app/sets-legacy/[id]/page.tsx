import { notFound } from "next/navigation";

// Retired route. The canonical set page is /sets/[id]. Nothing links here and
// robots.txt already disallows /sets-legacy; return a real 404.
export default function RetiredSetsLegacyPage() {
  notFound();
}
