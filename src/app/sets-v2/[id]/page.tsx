import { notFound } from "next/navigation";

// Retired route. The canonical set page is /sets/[id]. Nothing links here and
// robots.txt already disallows /sets-v2; return a real 404 so any stray old URL
// drops out of the index rather than serving a duplicate.
export default function RetiredSetsV2Page() {
  notFound();
}
