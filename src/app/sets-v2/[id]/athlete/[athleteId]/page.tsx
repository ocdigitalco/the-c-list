import { notFound } from "next/navigation";

// Retired route. The canonical per-set athlete page is
// /sets/[id]/athlete/[athleteId]. Nothing links here and robots.txt disallows
// /sets-v2; return a real 404.
export default function RetiredSetsV2AthletePage() {
  notFound();
}
