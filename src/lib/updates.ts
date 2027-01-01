// IMPORTANT: Add a new update entry here every time a checklist, box config,
// odds, or feature is added to the app. Keep sorted newest first.
// This includes UI changes and data phases — one entry per user-visible change,
// dated to its commit.

export interface Update {
  id: string;
  title: string;
  date: string; // ISO 8601
  summary: string;
  description: string; // markdown
  tags: string[]; // "checklist" | "box-config" | "odds" | "feature" | "announcement"
  setId?: number;
}

export const updates: Update[] = [
  {
    id: "2026-topps-star-wars-masterwork",
    title: "Added 2026 Topps Star Wars Masterwork",
    date: "2026-12-31T12:00:00-08:00",
    summary:
      "2026 Topps Star Wars Masterwork: 658 cards across 21 subsets, a 100-card Characters base, 96 on-card autographs with multi-signed cards up to a ten-signature book card, Razor Crest and Mandalorian prop relics, 249 one-of-one sketch cards, and the full Hobby odds sheet.",
    description: `## Added 2026 Topps Star Wars Masterwork

Masterwork is Topps' premium Star Wars line, and the 2026 edition lands with **658 cards across 21 subsets** and its full Hobby odds sheet. A **100-card Characters base** sits under a numbered parallel rainbow from an unnumbered Blue to a 1/1 Gold and printing plates, while the inserts lean on original art — **Cosmic Chronicles** (paintings by Traci Easterday), **Sidekicks Special** (illustrations by Nick Oei) and a 28-card **Dark Lord** run tracing Darth Maul. The chase is signatures and relics: **96 On Card Autographs** with first Star Wars signings from Jeremy Allen White, Wanda Sykes and Danny Trejo, multi-signed **Duo, Trio and Quad** cards and a single ten-signature **Ultimate Autograph Book Card**; the new **Galactic Credits** autographs in Bronze, Silver and Gold (/10, /5, 1/1); and **Razor Crest** and **Mandalorian and Grogu** prop relics with signed versions. Every **sketch card** is a one-of-one, drawn by 249 artists. **96 parallels** and **115 Hobby odds lines** are stored; print runs for Base Blue, the Autograph Pen Relic and the Ultimate Book Card — plus the base-card and Galactic Credits Autographs odds lines — are not published. Sold as a two-autograph-per-master-box Hobby product. The set releases **December 30, 2026**.`,
    tags: ["checklist", "odds"],
    setId: 936,
  },
  {
    id: "2026-topps-composite-formula-1-odds",
    title: "Added odds and parallels to 2026 Topps Composite Formula 1",
    date: "2026-12-30T12:00:00-08:00",
    summary:
      "2026 Topps Composite Formula 1: the official Topps odds sheet is live — 180 parallels down to one-of-one SuperFractors and FoilFractors, with per-pack odds for the Hobby and Value Blaster boxes and a December 29, 2026 release date.",
    description: `## Added odds and parallels to 2026 Topps Composite Formula 1

Topps has published the official odds sheet for **2026 Topps Composite Formula 1**, and the checklist now carries its full parallel and pack-odds data. Each brand's Chrome, autograph and relic card types gain their own parallel rainbow — **180 numbered and unnumbered parallels** in all, running down to one-of-one **SuperFractors** and **FoilFractors**. Pack odds are stored for both the **Hobby** and **Value Blaster** boxes, including the box-exclusive parallels (Gray and Gray Lava Refractors and the Resurgence static parallels are Value Blaster only; the hobby-only inserts cover the Gilded, Composite Swatch and Home Track card types). **The Grail** keeps its three per-card pull rates. The set releases **December 29, 2026**.`,
    tags: ["odds"],
    setId: 917,
  },
  {
    id: "2026-27-topps-chrome-basketball",
    title: "Added 2026-27 Topps Chrome Basketball",
    date: "2026-12-29T15:00:00-08:00",
    summary:
      "2026-27 Topps Chrome Basketball: 1,463 cards across 54 subsets, a 300-card base with a 50-card rookie class, fifteen autograph sets led by Topps Chrome Autographs, Gold Logoman cards, and 1996-97 retro cards and buyback autographs.",
    description: `## Added 2026-27 Topps Chrome Basketball

Chrome is Topps' chromium flagship, and the 2026-27 basketball edition arrives mid-season with **1,463 cards across 54 subsets**. The **300-card base** runs as three numbered groups — Base Cards I, II and III — and its final fifty cards (251-300) are the **rookie class**, headlined by **AJ Dybantsa**; two variation sets reuse the base numbers. Autographs are the heart of the product across **fifteen autograph sets**, led by **Topps Chrome Autographs** with Chromographs, Hardlines, Vapor Ink and the rookie-only Future Stars, Next Stop Signatures and Topps Rookie Signatures. **Gold Logoman** cards of Shai Gilgeous-Alexander, Victor Wembanyama and Cooper Flagg top the chase. Short-print inserts include **Kaiju** (new to basketball), Ultra Violet, Glass Canvas and Helix, and the set revives the **1996-97 Topps Chrome** design through retro cards and buyback autographs, plus ten Phil Knight autographs. Three box types: Hobby, Jumbo and First Day Issue. **Parallels and pack odds have not been published yet.** The set releases January 28, 2027.`,
    tags: ["checklist"],
    setId: 935,
  },
  {
    id: "2026-topps-finest-football",
    title: "Added 2026 Topps Finest Football",
    date: "2026-12-29T13:00:00-08:00",
    summary:
      "2026 Topps Finest Football: 998 cards across 30 subsets, a 350-card base in four rarity tiers, nine autograph sets including Finest Fans celebrity signers, and Finest Rookie Patch Autographs.",
    description: `## Added 2026 Topps Finest Football

Finest is Topps' chromium football set, built on a **350-card base split across four rarity tiers** — Common, Uncommon, Rare and Super Rare — with **998 cards across 30 subsets**. The same **45 rookies** appear in each of the first three tiers and 24 carry into Super Rare. Seventeen insert sets run from **Arrivals** and **Finest Phenoms** to **Finest Futures**, **The Man** and **Landmark Metal Series**. Signatures span **nine autograph sets**, including **Rookie Autographs**, **Greats Autographs**, the player-and-fan **Gustographs**, **Finest Fans** — celebrity fans from wrestling, baseball, basketball and music signing with an NFL team — and the patch-backed **Finest Rookie Patch Autographs**. Four box types are planned: Hobby, First Day Issue, Mega and Breaker's Delight. **Parallels and pack odds have not been published yet.** The set releases January 22, 2027.`,
    tags: ["checklist"],
    setId: 934,
  },
  {
    id: "2026-topps-mls-black-and-white-soccer",
    title: "Added 2026 Topps MLS Black and White Soccer",
    date: "2026-12-29T12:00:00-08:00",
    summary:
      "2026 Topps MLS Black and White Soccer: 228 cards across 8 subsets, the first MLS edition of the Black and White brand, Global Impact parallels in national flag colours, and official Hobby odds.",
    description: `## Added 2026 Topps MLS Black and White Soccer

Black and White has been a Topps.com exclusive since 2018, and 2026 is the first year it covers two leagues — this is the brand's first **Major League Soccer** release, a sibling to the baseball edition. Like it, it is a photography set printed in black and white, where the only colour on a card comes from its parallels: a ladder that ends at the rarest tier of all, **Full Color**. An **80-card base set** mixes current MLS players, rookies and league greats in their period kits, anchoring **228 cards across 8 subsets**. The signature insert is **Global Impact**, whose parallels are rendered in each player's **national flag colours**, alongside **Developmental, Golden Hour and Flashpoint**. Signatures come as on-card autographed versions of the base, Global Impact and Developmental cards. **28 parallels** carry official **Hobby odds**; the numbered-parallel print runs have not been published. Sold as a single one-autograph Hobby box. The set releases December 28, 2026.`,
    tags: ["checklist", "odds"],
    setId: 933,
  },
  {
    id: "2026-bowman-draft-baseball",
    title: "Added 2026 Bowman Draft Baseball",
    date: "2026-12-27T12:00:00-08:00",
    summary:
      "2026 Bowman Draft Baseball: 1,247 cards across 29 subsets, the 2026 draft class on paper and Chrome, Chrome Prospect Autographs as the chase, and a new one-autograph Hobby box.",
    description: `## Added 2026 Bowman Draft Baseball

Bowman Draft closes the prospecting year with the first pro-uniform cards of the **2026 draft class** alongside the game's top prospects: **1,247 cards across 29 subsets**, led by a **200-card base set on both paper and Chrome stock**. The chase is the **Chrome Prospect Autographs** — standard, Gold Ink (/15) and PackFractor (/89) — topped by one-of-one Superfractors and Printing Plates. Returning inserts **Crystallized, Bowman Spotlights and Final Draft** are joined by the new **Uncharted Skies and Blast Radius**, and **Dream Draft Picks** returns with its checklist still to come from Topps. New this year is a **one-autograph Hobby box** — the first Hobby format in Bowman Draft history — alongside the three-autograph Jumbo box. Pack odds have not been published. The set releases January 13, 2027.`,
    tags: ["checklist"],
    setId: 932,
  },
  {
    id: "2026-topps-black-and-white-baseball",
    title: "Added 2026 Topps Black and White Baseball",
    date: "2026-12-23T13:00:00-08:00",
    summary:
      "2026 Topps Black and White Baseball: 345 cards across 13 subsets, a parallel ladder that ends at Full Color, camera-named inserts, and official Hobby and Mega odds.",
    description: `## Added 2026 Topps Black and White Baseball

Topps Black and White is a photography set printed in black and white, where the only colour on a card comes from its parallels: a ladder that climbs Green, Yellow, Negative, Blue, Purple, Red and Orange to the rarest tier of all, **Full Color**. A **120-card base set** anchors **345 cards across 13 subsets**, joined by short-print and super-short-print image variations (SP and SSP, numbered to each player's base card) and inserts named for the language of the camera — **Developmental, Shutter Speed, Frame Rate, Depth of Field, Golden Hour, Flashpoint** and the Mega-exclusive **Vintage Vantage**. Signatures come as seventy **Sticker Autographs** in every box format and ten **On-Card Autographs** found only in Hobby. **41 parallels** carry official **Hobby and Mega odds**; the only published print run is Golden Hour, numbered to 50. Sold as Hobby and as Mega / Hobby Lite boxes. The set releases December 23, 2026.`,
    tags: ["checklist", "odds"],
    setId: 931,
  },
  {
    id: "2026-topps-stadium-club-baseball",
    title: "Added 2026 Topps Stadium Club Baseball",
    date: "2026-12-23T12:00:00-08:00",
    summary:
      "2026 Topps Stadium Club Baseball: 1,199 cards across 25 subsets, a 300-card base with a full Chrome variation, and the new Road to 3000 Autographs pairing Kershaw with fourteen catchers.",
    description: `## Added 2026 Topps Stadium Club Baseball

Topps Stadium Club returns with its photography-first, full-bleed base set: **1,199 cards across 25 subsets**, built on a **300-card base** that is mirrored number-for-number by a full **Chrome variation**, plus a short Design Variation. The insert lineup is led by **Beam Team, Savage Sluggers and Club Kings** and the die-cut **Triumvirates** team trios, with photo-driven runs like Focus Frame, Say Cheese and Stadium Lights. On-card autographs run deep across nine signature sets, headlined by the new **Road to 3000 Autographs** — Clayton Kershaw paired with fourteen catchers from his climb to 3,000 strikeouts — and the Cosigners dual autographs. Three box types (Hobby, Mega, Value Blaster); parallels and pack odds have not been published. The set releases January 13, 2027.`,
    tags: ["checklist"],
    setId: 930,
  },
  {
    id: "2026-topps-carbon-formula-1",
    title: "Added 2026 Topps Carbon Formula 1",
    date: "2026-12-18T12:00:00-08:00",
    summary:
      "2026 Topps Carbon Formula 1: 383 cards across 16 subsets, 67 numbered parallels and official Hobby odds, in a one-pack box that guarantees an autograph, a relic and a numbered parallel.",
    description: `## Added 2026 Topps Carbon Formula 1

Topps Carbon is a hit-driven, one-pack Formula 1 product: a single five-card pack per box, and every box delivers **one autograph, one relic and one numbered parallel**. A **50-card base set in two designs** (Base Cards I and II) covers the 2026 grid plus six legends for **383 cards across 16 subsets**, with **67 numbered parallels** climbing a Carbon Fiber ladder — Green, Purple, Gold, White, Orange, Black & White, Atomic Black, Red — to a one-of-one SuperFractor, all carrying **official Topps Hobby odds**. The chase runs through the Carbon Exposure and Carbonized inserts, the Carbon Autographs, Carbon Bonds dual autographs and Carbon White and Gold Signatures (/10), and the relic lineup of Bodywork Relics, Carbon Cuts, Carbon Premier Patches and Triple Headers alongside the autograph relics. The rarest cards are the **Bodywork Relics and Bodywork Autograph Relics (/5)** and the **Carbon Moments Autograph Inscriptions (/3)**. The set releases December 10, 2026.`,
    tags: ["checklist", "odds"],
    setId: 929,
  },
  {
    id: "2025-26-topps-merlin-uefa-club-competitions",
    title: "Added 2025-26 Topps Merlin UEFA Club Competitions",
    date: "2026-12-16T12:00:00-08:00",
    summary:
      "2025-26 Topps Merlin UEFA Club Competitions: 772 cards across 23 subsets, 142 parallels and four box types, with the 1/1 Stained Glass chase and a new Master & Apprentice box.",
    description: `## Added 2025-26 Topps Merlin UEFA Club Competitions

The Merlin name returns on Chrome stock for the UEFA Club Competitions. A **200-card base set** anchors **772 cards across 23 subsets**, with **142 parallels** climbing from an unnumbered Refractor to the one-of-one SuperFractor. The chase runs through the painterly **Renaissance** insert and its all-one-of-one **Stained Glass** version, **The Shiny**, and a **Merlin's 1996 30th Anniversary Card**, on top of a deep autograph lineup led by the main Autograph Cards run and the Superpowered Synergies dual signatures. Four box types each hold their own exclusives — **Hobby** (Merlin's Match Ball Signatures, The Grail, Mojo parallels), **Breaker Delight** (Merlin's Gold Autographs, Geometric autograph parallels), the new **Master & Apprentice** box (Merlin's Masters, Merlin's Apprentices and their dual autographs) and **Value Blaster** (Merlin's Gamers, Mini-Diamond parallels). The set releases December 10, 2026; Topps has not published pack odds.`,
    tags: ["checklist", "box-config"],
    setId: 928,
  },
  {
    id: "2026-27-topps-hoops-basketball-odds",
    title: "Official pack odds on 2026-27 Topps Hoops Basketball",
    date: "2026-12-14T12:00:00-08:00",
    summary:
      "2026-27 Topps Hoops Basketball: official pack odds attached for Hobby, Value, Hanger and Mega boxes across 291 parallels.",
    description: `## Official pack odds on 2026-27 Topps Hoops Basketball

Every parallel and insert in 2026-27 Topps Hoops Basketball now carries **official Topps pack odds** for the four stored box types — **Hobby, Value, Hanger and Mega**. The update adds **291 parallels** (the Pixel Burst and Light Burst color ladders, Green Hoops, Orange Hoops, Rainbow, Platinum and Topps Logo) plus the seven Finals Pursuit chase tiers and the base odds for every insert and autograph subset. Print runs have not been published, so the parallels are listed unnumbered; Fanatics-box figures were supplied but are not stored, and the parallels that live only in Fanatics and Mega note that they are also found in Fanatics boxes.`,
    tags: ["odds"],
    setId: 910,
  },
  {
    id: "debut-patches-tab",
    title: "Debut Patches tab on Chrome Update Series Baseball",
    date: "2026-12-11T15:00:00-08:00",
    summary:
      "2026 Topps Chrome Update Series Baseball has a Debut Patches tab with all 197 MLB Rookie Debut Patch Autographs and nine card images.",
    description: `## Debut Patches tab on Chrome Update Series Baseball

The marquee cards of 2026 Topps Chrome Update Series Baseball now have their own tab. **Debut Patches** sits right after Overview and gathers all **197 MLB Rookie Debut Patch Autographs** — the one-of-one redemption cards that pair a rookie's signature with the patch from his first big-league game — with **nine card images** of the headliners, each linking to that player's page in the set. The subset shows only in this tab, so no card appears twice.`,
    tags: ["feature"],
    setId: 927,
  },
  {
    id: "2026-topps-chrome-update-series-baseball",
    title: "Added 2026 Topps Chrome Update Series Baseball",
    date: "2026-12-11T14:00:00-08:00",
    summary:
      "2026 Topps Chrome Update Series Baseball: 1,594 cards across 45 subsets, 398 parallels and official odds for six box types.",
    description: `## Added 2026 Topps Chrome Update Series Baseball

Topps Chrome Update closes out the 2026 Chrome baseball year: a **200-card base set** that is more than half rookies, five base variation sets, 23 inserts and 16 autograph sets for **1,594 cards across 45 subsets**. All **398 parallels** carry **official pack odds for six box types** (Hobby, Jumbo, First Day Issue, Breaker Delight, Mega and Value Blaster), with many locked to a single format. The headline cards are the **197 one-of-one MLB Rookie Debut Patch Autographs**, each pairing a rookie's signature with the MLB Debut patch from his first big-league game. The set released December 10, 2026.`,
    tags: ["checklist", "odds", "box-config"],
    setId: 927,
  },
  {
    id: "2026-topps-t205-baseball",
    title: "Added 2026 Topps T205 Baseball",
    date: "2026-12-11T12:00:00-08:00",
    summary:
      "2026 Topps T205 Baseball: 300-player base set with 12 advertising-back parallels, four variation sets, 114 on-card autographs and the box configuration.",
    description: `## Added 2026 Topps T205 Baseball

The second-year revival of Topps' 1911 gold-border tobacco tribute is live: a **300-player base set** (including 54 rookies and legends from Babe Ruth to Ichiro), each base card with **12 advertising-back parallels** named for the old tobacco brands. Four variation sets (Design, Backward Hat, City Connection, No Cap), the T80 Rookie Series, Pitch Grips, a five-card Cy Young insert and an Amundsen's South Pole Expedition super short print round out **795 cards across 10 subsets**, with **114 on-card autographs**.

The **box configuration** is attached: a master box holds four mini boxes of four ten-card packs, a case holds four master boxes, and one autograph is guaranteed per master box. Topps' checklist lists cards by player and team without card numbers, and pack odds and parallel print runs have not been published; this page will update when they are. The set releases January 7, 2027.`,
    tags: ["checklist", "box-config"],
    setId: 924,
  },
  {
    id: "box-guarantees-ten-sets",
    title: "Box guarantees corrected on ten sets",
    date: "2026-12-09T15:00:00-08:00",
    summary:
      "Corrected box guarantees on ten sets so autographs and relics per box show on the set page and in the Break Hit Calculator.",
    description: `## Box guarantees corrected on ten sets

Ten sets stored their per-box autograph and relic guarantees under keys the app did not read, so the counts never appeared on the set page or in the Break Hit Calculator. They now use the standard \`autos_per_box\` (every autographed card, including autograph relics) and \`relics_per_box\`, with the full breakdown in the box notes. Affected sets: 2025 and 2026 Topps Museum Collection Baseball, 2026 Topps Tier One Baseball, 2026 Topps Knockout UFC, 2025 Topps Royalty UFC, 2025 Topps Universe WWE, 2025 Topps Resurgence Football, 2025-26 Topps Museum Collection UEFA Club Competitions, 2026 Topps Chrome U.S. Winter Olympics & Paralympic Team Hopefuls, and 2025-26 Topps Three Basketball.`,
    tags: ["box-config"],
  },
  {
    id: "2026-topps-museum-collection-world-baseball-classic",
    title: "Added 2026 Topps Museum Collection World Baseball Classic",
    date: "2026-12-09T12:00:00-08:00",
    summary:
      "2026 Topps Museum Collection World Baseball Classic: 479 cards across 10 subsets, with players from 20 national teams, plus the hobby box configuration",
    description: `## 2026 Topps Museum Collection World Baseball Classic

Topps' premium Museum Collection format comes to the World Baseball Classic: **479 cards across 10 subsets**, with players from **20 national teams**. The 100-card base set leans on the United States, Japan, the Dominican Republic and Venezuela, and Shohei Ohtani, Aaron Judge, Juan Soto and Paul Skenes run throughout the checklist. On-card autographs come as Archival Autographs, Atelier book cards and Nameplate Patch book autographs, while the memorabilia side spans Meaningful Material Relics with game-worn jersey swatches and WBC Base Relic cards holding pieces of game-used bases. The 19-card Dual Player Signature Swatches set includes Shohei Ohtani with Aaron Judge and with Munetaka Murakami.

The **hobby box configuration** is attached: a single eight-card pack with two autographs and one relic, eight boxes to a case, priced at $439.99. Topps has not yet published the parallels or pack odds; this page will update when they do. The set releases January 6, 2027.`,
    tags: ["checklist", "box-config"],
    setId: 923,
  },
  {
    id: "unpublished-subsets-on-overview",
    title: "Unpublished card types now listed on set Overview",
    date: "2026-12-04T13:30:00-08:00",
    summary:
      "Set pages now list card types whose checklists are not yet published, with their odds, on the Overview tab.",
    description: `## Unpublished card types on the Overview tab

A card tab is now hidden when every subset in it has zero cards, so set pages no longer show an empty tab (or a "(0)" count). Those not-yet-published card types are instead listed on the **Overview** tab under "Checklist not yet published", each with its note, its own pull odds and its parallels — so nothing is lost when the tab goes away. Card types that have cards keep their tab exactly as before.`,
    tags: ["feature"],
  },
  {
    id: "2026-bowman-u-signature-football",
    title: "Added 2026 Bowman U Signature Football",
    date: "2026-12-04T12:00:00-08:00",
    summary:
      "2026 Bowman U Signature Football: 585 cards across 15 subsets, 84 parallels and official Hobby and Mega odds",
    description: `## 2026 Bowman U Signature Football

Topps' autograph-led college football release is live: **585 cards across 15 subsets**. The 100-card base set covers current college players — Arch Manning, Bryce Underwood, CJ Carr and Dante Moore — with 13 parallels down to a one-of-one Platinum, and a 27-card Legends Short Prints set shows Tom Brady, Peyton Manning and Barry Sanders in their college uniforms. The main autograph set, Bowman U Signatures, runs to 192 players, joined by chrome autograph variations, Heisman winner autographs, relic autographs and a small Fan Autographs set signed by well-known supporters.

**84 numbered parallels** and official **Hobby and Mega** pack odds are attached. A hobby box holds six packs of five cards with six autographs, one per pack on average; a Mega box offers the same 30 cards with no guaranteed hit. The rarest card is a single Tom Brady Signature Tribute relic autograph with five versions numbered from five down to one. The set released December 4, 2026.`,
    tags: ["checklist", "odds", "box-config"],
    setId: 922,
  },
  {
    id: "2026-topps-royalty-wwe",
    title: "Added 2026 Topps Royalty WWE",
    date: "2026-12-04T12:00:00-08:00",
    summary:
      "2026 Topps Royalty WWE: 878 cards across 39 subsets, 105 numbered parallels and official hobby odds",
    description: `## 2026 Topps Royalty WWE

Topps' top-end WWE release is live: **878 cards across 39 subsets**, with nearly every card serial numbered. The 100-card base set is numbered to 99 and mixes current Raw, SmackDown and NXT talent with legends like Undertaker, The Rock and "Stone Cold" Steve Austin. Around it sit 30 autograph subsets — dual, triple and four-signature cards, the one-of-one WrestleMania and USA 250 patch autograph redemptions, a 21-card Welcome to the Club set pairing John Cena with fellow Grand Slam Champions, and seven anniversary autograph subsets for Steve Austin, The Rock, CM Punk, the Dudley Boyz, the nWo, Lita and Trish Stratus.

**105 numbered parallels** run down to one-of-one Platinum and Liquid Gold versions, and official **Hobby** pack odds are attached for all 144 odds lines. The hardest pulls are the Fatal 4 Way Autographs Platinum and the Liquid Gold parallel at 1:2,014 packs, followed by several Platinum one-of-ones at 1:1,007. Each hobby box is a single ten-card pack with six autographs and two relics. The set released December 4, 2026.`,
    tags: ["checklist", "odds", "box-config"],
    setId: 921,
  },
  {
    id: "2026-topps-royalty-ufc-release-date",
    title: "2026 Topps Royalty UFC release date set to November 13, 2026",
    date: "2026-12-02T12:00:00-08:00",
    summary:
      "Set the 2026 Topps Royalty UFC release date to November 13, 2026, so it sorts by its real street date.",
    description: `## 2026 Topps Royalty UFC — release date

Set the **2026 Topps Royalty UFC** release date to **November 13, 2026** (street date), so it now sorts by its real release across All Sets and the checklists index.`,
    tags: ["announcement"],
    setId: 911,
  },
  {
    id: "per-set-player-titles",
    title: "Player pages inside each set have their own titles",
    date: "2026-12-01T12:00:00-08:00",
    summary:
      "Player pages inside each set now have their own titles and descriptions in search results.",
    description: `## Per-set player pages get real titles

Every player's page inside a set — like a single athlete's cards within one release — now has its own search-result title and description instead of the generic site name. Titles read "{Player} cards in {Set}", and descriptions summarize that player's card, autograph and numbered-parallel counts for the set.

Pages with only a card or two in a set, and set shells with no cards yet, are kept out of search results until they have more to show, so search engines spend their time on the pages collectors actually want.`,
    tags: ["feature"],
  },
  {
    id: "2025-26-topps-five-star-basketball",
    title: "Added 2025-26 Topps Five Star Basketball",
    date: "2026-11-29T16:00:00-08:00",
    summary:
      "2025-26 Topps Five Star Basketball: 587 cards across 17 subsets, 65 numbered parallels and official hobby odds",
    description: `## 2025-26 Topps Five Star Basketball

Topps' all-autograph premium basketball release is live: **587 cards across 17 subsets**, every card serial numbered. The 100-card base set is itself a Gold version numbered to 50, and sixteen autograph subsets fill out the rest — from Five Star Autographs and Five Star Rookie Autographs (both /199) to dual-signed Golden Graphs and Silver Signatures, the one-of-one Quotable inscriptions, and two five-swatch relic autograph subsets.

**65 numbered parallels** carry their print runs down to one-of-one FoilFractors, and official **Hobby** pack odds are attached for all 76 odds lines. The hardest pulls are Welcome to the Club dual autographs at 1:1,511 packs and the Star Scripts FoilFractor at 1:814. Each hobby box holds one six-card pack with five autographs. The set released November 24, 2026.`,
    tags: ["checklist", "odds", "box-config"],
    setId: 920,
  },
  {
    id: "sold-prices-turn-on-notice",
    title: "Set pages say when sold prices turn on",
    date: "2026-11-29T15:00:00-08:00",
    summary:
      "Set pages now say when sold prices turn on for new releases, instead of a disabled button on every row",
    description: `## When sold prices turn on

For a newly released set, "Last sold" prices need a few days of eBay sales before they mean anything. Set pages used to show a greyed-out "Sales from …" button on every single row during that window — easy to mistake for a broken control, and it clipped on mobile.

Now there's a single line above the checklist tabs — *"Sold prices turn on Dec 26, three days after release."* — and no per-row control until pricing is live. Once a set has been out a few days, the live "Last sold" lookups return as before.`,
    tags: ["feature"],
  },
  {
    id: "2025-26-bowman-university-best-basketball-odds",
    title: "2025-26 Bowman University Best Basketball hobby odds",
    date: "2026-11-29T12:00:00-08:00",
    summary:
      "2025-26 Bowman University Best Basketball: official hobby pack odds attached; Game Graphs now counted as an autograph subset",
    description: `## 2025-26 Bowman University Best Basketball

Official **Hobby** pack odds are live — **133 odds entries** from Topps' odds sheet, covering all 17 subsets and their parallel ladders. Base cards fall 6:1 and the Base SuperFractor 1:1,212.

**Game Graphs** is now counted as an **autograph subset**: the "Graphs" in the name is a signature, so its 89 cards join the set's autograph totals.`,
    tags: ["odds", "checklist"],
    setId: 843,
  },
  {
    id: "2026-topps-chrome-marvel-studios",
    title: "Added 2026 Topps Chrome Marvel Studios",
    date: "2026-11-28T14:00:00-08:00",
    summary:
      "2026 Topps Chrome Marvel Studios: 878 cards across 32 subsets, 121 parallels and official odds for Hobby, Breaker Delight, Value Blaster and Doom Packs",
    description: `## 2026 Topps Chrome Marvel Studios

The Chrome Marvel Studios release is live with Avengers: Doomsday at its center: **878 cards across 32 subsets** — a 200-card base set (17 trading card debuts, including the live-action Doctor Doom), inserts from Road to Doomsday and Marvel Zombies to Wonder Man, Daredevil: Born Again Season 2, X-Men '97 Season 2 and The Punisher: One Last Kill, and more than 160 actor autographs across single, dual, trio and quad signings, Power Cosmic on-card autographs and four one-of-one Actors Notes duals.

**121 parallels** carry their print runs, and official pack odds are attached for all four formats: **Hobby, Breaker Delight, Value Blaster and Doom Packs**. Doom Packs are a Hobby-exclusive pack with their own 30-card checklist, autographs and sketch cards. The Celestial Arrival Gold and the Doom Mask Shadowbox SuperFractor are the rarest listed cards at 1:503,680 Hobby packs. The set releases December 23, 2026.`,
    tags: ["checklist", "odds", "box-config"],
    setId: 919,
  },
  {
    id: "2026-topps-gilded-collection-baseball-odds",
    title: "2026 Topps Gilded Collection Baseball hobby odds",
    date: "2026-11-28T13:00:00-08:00",
    summary:
      "2026 Topps Gilded Collection Baseball: official hobby pack odds attached for all 12 subsets and 47 parallels",
    description: `## 2026 Topps Gilded Collection Baseball

Official **Hobby** pack odds are live — **59 odds entries** covering all **12 subsets** and **47 parallels** with their print runs, from Topps' odds sheet dated November 23, 2026. Base cards fall 1:2 packs and Topps Chrome Gold Autographs 1:6.

The rarest listed cards are the Gold Framed Hall of Famers Plaque Autographs Platinum at 1:7,796 packs, the Statuesque Gold Variation at 1:6,237 and the Cast in Gold SuperFractor autograph at 1:5,197; the 24K gold one-of-ones fall 1:1,299. Three parallels Topps did not list on the sheet (the Gold Framed Hall of Famers Autographs Canasite and two Statuesque gold variants) render without odds.`,
    tags: ["odds"],
    setId: 918,
  },
  {
    id: "2026-27-topps-flagship-basketball-jumbo-case",
    title: "2026-27 Topps Flagship Basketball Jumbo case size",
    date: "2026-11-28T12:00:00-08:00",
    summary:
      "2026-27 Topps Flagship Basketball: Jumbo boxes come 6 to a case",
    description: `## 2026-27 Topps Flagship Basketball

Jumbo boxes come **6 to a case**. The rest of the box configuration is unchanged — a Jumbo box is 10 packs of 28 cards with 1 autograph and 1 relic.`,
    tags: ["box-config"],
    setId: 896,
  },
  {
    id: "2026-topps-gilded-collection-baseball",
    title: "Added 2026 Topps Gilded Collection Baseball",
    date: "2026-11-20T12:00:00-08:00",
    summary:
      "2026 Topps Gilded Collection Baseball checklist added: 560 cards across 12 subsets with 50 numbered parallels and the hobby box configuration",
    description: `## 2026 Topps Gilded Collection Baseball

The gold-themed premium baseball release is live — **560 cards across 12 subsets**: a 200-card chrome base set (every card numbered to 99), the Gold Regalia (100), Gold Storm (25) and Statuesque (4) inserts, the new **24K** insert of 24 one-of-one gold cards, and seven autograph programs (207 cards) led by Topps Chrome Gold Autographs (67), two Hall of Fame programs and the new Gilded Ink.

**50 numbered parallels** carry their print runs, from the base refractor ladder (Gold Wave /75 down to Electroblack /5 and the 1/1 SuperFractor) through the Canasite/Rose Gold/Emerald/Onyx/Ruby/Platinum autograph ladder. Hobby boxes hold two packs of four cards with two autographs guaranteed; a case is four boxes. The set releases December 25, 2026. Pack odds will be added when Topps publishes them.`,
    tags: ["checklist", "box-config"],
    setId: 918,
  },
  {
    id: "2026-topps-finest-formula-1-odds",
    title: "2026 Topps Finest Formula 1 odds + parallels",
    date: "2026-11-19T12:00:00-08:00",
    summary:
      "2026 Topps Finest Formula 1: official hobby odds and 120 parallels with print runs",
    description: `## 2026 Topps Finest Formula 1

Official **Hobby** pack odds are live across the checklist — **142 odds entries** covering 21 subset lines and all **120 parallels** with their print runs. The base set runs Common, Uncommon, Rare and Super Rare, each carrying the Finest refractor ladder: Refractor and X-Fractor (unnumbered), Green /99, Purple /75, Gold /50, Orange /25, Black /10, Red /5 and the 1/1 SuperFractor.

Inserts Finest Drivers, Finest Formulas, Finishers and World's Finest add a Checkerboard Refractor to the ladder, while the autograph, autograph-relic and relic programs — Finest Autographs, Starting Grid Signatures, Finest Duos Signatures, the relic quartet and more — are numbered "/N or less." The three-card **The Grail** publishes per-card odds; its G-3 figure (1:2,310) is stored as the subset's base odds, with the G-6 and G-9 figures recorded in the subset notes.`,
    tags: ["odds", "checklist"],
    setId: 903,
  },
  {
    id: "2026-topps-chrome-football-odds",
    title: "2026 Topps Chrome Football odds, parallels + final checklist",
    date: "2026-11-18T12:00:00-08:00",
    summary:
      "2026 Topps Chrome Football: official odds for eight box types, 531 parallels with print runs, final checklist with Prem1ere Patch Autographs",
    description: `## 2026 Topps Chrome Football

Official pack odds are live for all **eight box types** — Hobby, Hobby Jumbo, First Day Issue, Breaker Delight, Mega, Value Blaster, Hanger and Fanatics — covering every subset and all **531 parallels** with their print runs. Each box type carries its own refractor family: Prism in Hobby, Wave in Jumbo and First Day Issue, Geometric in Breaker Delight, RayWave and Football Leather in Value Blasters, Pulsar in Hangers and X-Fractors in Megas, with the FrozenFractor and 1/1 SuperFractor topping the base ladder.

The final checklist adds three autograph subsets — **2023 and 2024 Prem1ere Patch Autographs** and a Gold Shield Dual Autograph (Josh Allen / Matthew Stafford) — plus new Base Variation, Dual and Tecmo autographs and a Patrick Mahomes II redemption, for 112 new cards. First Day Issue boxes released November 13, 2026; Hobby and retail on November 18; Mega boxes follow December 2.`,
    tags: ["odds", "checklist", "box-config"],
    setId: 898,
  },
  {
    id: "2026-topps-composite-formula-1",
    title: "Added 2026 Topps Composite Formula 1",
    date: "2026-11-17T21:00:00-08:00",
    summary:
      "2026 Topps Composite Formula 1: 862 cards across 32 subsets; parallels and odds to follow",
    description: `## 2026 Topps Composite Formula 1

The checklist is live — **862 cards across 32 subsets**, with seven Topps brands feeding one F1 release: Paddock Pass, Chrome Black, Allen & Ginter, Cosmic Chrome, Midnight, World on Wheels and Resurgence each contribute a design across the 225-card base set, and Heritage appears in the F1 Flashbacks insert. The checklist covers all 22 current drivers, including rookie Arvid Lindblad, plus team principals and legends from Fangio to Räikkönen.

Topps has published the checklist and box configuration — Hobby and Value Blaster — but not the parallels or pack odds. Those will be added here when Topps releases them.`,
    tags: ["checklist", "box-config"],
    setId: 917,
  },
  {
    id: "2026-topps-pro-debut-baseball",
    title: "Added 2026 Topps Pro Debut Baseball",
    date: "2026-11-17T18:00:00-08:00",
    summary:
      "2026 Topps Pro Debut Baseball: 977 cards across 16 subsets with Hobby Jumbo odds and 80 parallels",
    description: `## 2026 Topps Pro Debut Baseball

The official Minor League Baseball release is live — **977 cards across 16 subsets**, a 200-card base set of prospects pictured with their minor-league clubs, each with a Chrome version that falls six per pack. New inserts this year are 2025 Arizona Fall League Stars, Pipeline Pairings and Pro Debut Gamers, joining Stars of MiLB and Ballpark Promos.

Hobby Jumbo pack odds are listed for every subset and all **80 parallels**, from the base foil ladder (Purple /299 down to Red /10 and the 1/1 FoilFractor) through the Chrome Refractor ladder and each autograph program. Future Cornerstones, Dual and Triple Autographs and Jumbo Autograph Relics return, and every Hobby Jumbo box carries four autographs.`,
    tags: ["checklist", "odds"],
    setId: 916,
  },
  {
    id: "topps-definitive-basketball-egor-demin-merge",
    title: "Fixed duplicate Egor Dëmin in Topps Definitive Basketball",
    date: "2026-11-17T15:00:00-08:00",
    summary:
      "2025-26 Topps Definitive Basketball listed Egor Dëmin twice under two spellings — the cards are now merged under one player",
    description: `## One Egor Dëmin, nine cards

**2025-26 Topps Definitive Basketball** listed Egor Dëmin under two spellings — one with a Latin "ë" and one with a Cyrillic "ё" — which split his nine autograph and relic cards across two separate player entries. They are now merged into a single Egor Dëmin, and his cards from this set join the rest of his checklist on one page.

The Cyrillic spelling now folds to the same player everywhere, and the old link redirects to the canonical page.`,
    tags: ["checklist"],
    setId: 868,
  },
  {
    id: "2025-26-topps-x-bob-ross-the-joy-of-basketball",
    title: "Added 2025-26 Topps x Bob Ross The Joy of Basketball",
    date: "2026-11-17T12:00:00-08:00",
    summary:
      "2025-26 Topps x Bob Ross The Joy of Basketball: 245 cards with Hobby and Happy Little Box odds and 17 parallels",
    description: `## 2025-26 Topps x Bob Ross The Joy of Basketball

The first Bob Ross collaboration in basketball cards is live — **245 cards across 8 subsets**, with 105 current stars, rookies and Hall of Famers set against Ross's painted landscapes. The rookie class includes Cooper Flagg, Kon Knueppel and Dylan Harper, alongside LeBron James, Stephen Curry and Victor Wembanyama and legends like Bill Russell, Oscar Robertson and Walt Frazier. A Bob Ross card closes the checklist at 1:164 packs.

Odds are listed for both box formats — the **Hobby Collector's Box** and the single-pack **Happy Little Box** — across every insert and parallel the sheet carries. All **17 parallels** are named for Ross's paint colors, from Sap Green to the 1-of-1 Midnight Black, with sticker and on-card autograph versions distinguished. The Easel parallel is a Happy Little Box exclusive.`,
    tags: ["checklist", "odds"],
    setId: 915,
  },
  {
    id: "2026-topps-midnight-football-odds",
    title: "2026 Topps Midnight Football odds + parallels",
    date: "2026-11-16T12:00:00-08:00",
    summary:
      "2026 Topps Midnight Football: official Hobby, FDI and Instant odds plus 194 parallels with print runs",
    description: `## Odds and parallels for 2026 Topps Midnight Football

The **2026 Topps Midnight Football** checklist now carries the official Topps pack odds across all three box formats — **Hobby, First Day Issue, and Instant Packs** — for every subset and parallel the sheet lists.

All **194 numbered parallels** are live with their print runs, from the full base ladder (Zodiac and Moon Beam unnumbered, Morning /125 down through Midnight /12 and Daybreak /5 to the 1/1 Black Light) through each autograph and relic subset. Molten Mercury is First Day Issue exclusive and the Base Hourglass is Instant Packs exclusive, flagged as such on the odds tables.`,
    tags: ["odds", "checklist"],
    setId: 893,
  },
  {
    id: "2026-topps-royalty-tennis",
    title: "Added 2026 Topps Royalty Tennis",
    date: "2026-11-15T12:00:00-08:00",
    summary:
      "2026 Topps Royalty Tennis: 1,048 cards across 28 subsets with hobby odds and 83 parallels",
    description: `## 2026 Topps Royalty Tennis

The full **2026 Topps Royalty Tennis** checklist is live — **1,048 cards across 28 subsets**, from the 100-card base set (every card numbered to 99) through the autograph, relic, and booklet hits. The checklist runs from current champions and rising players to legends like Nadal, Graf, Agassi and Borg, with dual, triple, and quad autographs linked across their players.

Every subset carries its **hobby pack odds**, and all **83 numbered parallels** are listed with their print runs. Memorabilia is the centerpiece: Racket Knob Relics and Racket Knob Autographs return as 1/1s built around the butt cap of a player's racket, The Grip and Superior Relic Signatures are back, and On-Court Shoe Relics are new for 2026 with pieces of match-used shoes.`,
    tags: ["checklist", "odds"],
    setId: 914,
  },
  {
    id: "royalty-ufc-dana-white-bounty",
    title: "Dana White's $250,000 Royalty UFC bounty",
    date: "2026-11-14T12:00:00-08:00",
    summary:
      "Royalty UFC article updated with Dana White's $250,000 bounty for the 1/1 White/Trump USA 250 booklet.",
    description: `## Dana White's $250,000 bounty card

The 2026 Topps Royalty UFC breakdown has been updated: Dana White announced on Instagram that he will pay **$250,000** to whoever pulls the 1/1 **USA 250 Dual Patch Autographs Booklet**, a single booklet card signed by White and Donald J. Trump with a patch from the UFC Freedom 250 event on each side.

Topps published no pack odds for the card and only one copy exists, which already made it the likely scarcest card in the set. The article now explains the bounty, puts the prize in scale against box prices and recorded UFC card sales, and adds it to the FAQ.`,
    tags: ["announcement"],
    setId: 911,
  },
  {
    id: "2026-topps-museum-collection-baseball",
    title: "Added 2026 Topps Museum Collection Baseball",
    date: "2026-11-13T12:00:00-08:00",
    summary:
      "2026 Topps Museum Collection Baseball: 1,317 cards across 34 subsets with hobby odds and 150 numbered parallels.",
    description: `## 2026 Topps Museum Collection Baseball

The full **2026 Topps Museum Collection Baseball** checklist is live — **1,317 cards across 34 subsets**, from the 100-card base set through the autograph, relic, and book-card hits, plus the four Canvas Collection and Faces of Greatness sketch subsets.

Every subset carries its **hobby pack odds**, and all **150 numbered parallels** are listed with their print runs — the full base ladder (Gold /275 down to Emerald 1/1 and the 1/1 Printing Plates) and each hit subset's "/N or less" refractor-style parallels. Book cards, dual and triple relics, and co-signed cards are all linked across their players.`,
    tags: ["checklist", "odds"],
    setId: 913,
  },
  {
    id: "athlete-page-parallel-odds-table",
    title: "Redesigned parallel odds table on athlete pages",
    date: "2026-11-12T22:00:00-08:00",
    summary:
      "Parallel odds on athlete pages are now one line per parallel, with the box format shown once per subset and only repeated on rows that differ.",
    description: `## One line per parallel, with the format shown once

The per-subset parallel table on set-scoped athlete pages has been rebuilt. Each parallel is now a single row — **Parallel · Found in · Print run · Pack odds · eBay** on desktop, and a compact three-column layout on phones — instead of stacking the odds, format, and print run across several lines in a narrow column.

The box format is stated **once** in the subset header (e.g. "Promo Silver Packs only" when every parallel comes from one format, or "Hobby odds" otherwise) and repeated on a row only when that row's odds come from a different box (e.g. a Hanger-only Diamante inside an otherwise-Hobby subset). A parallel with no published odds shows **—** with its exclusivity, if known.

As part of the rebuild, base-subset parallels (like the Base Cards Diamante and Topps Foil Pattern) now resolve their own per-format odds instead of borrowing the base card's figure, so their true pull rates and box exclusivity show correctly.`,
    tags: ["feature"],
    setId: 896,
  },
  {
    id: "athlete-page-parallel-odds-resolver-fix",
    title: "Fixed parallel pack odds on athlete pages",
    date: "2026-11-12T20:00:00-08:00",
    summary:
      "Parallel odds on set-scoped athlete pages now resolve the subset's own per-format figure instead of borrowing the base set's 1:1 refractor odds.",
    description: `## Corrected parallel odds on athlete pages

On set-scoped athlete pages, a subset whose odds live in a non-default format (for example the promo-pack-only **1981-82 Topps Chrome Basketball** subset in 2026-27 Topps Flagship Basketball) was showing **1:1** on every parallel and **—** on its base. The resolver was reading a single selected format and, when the subset had no odds there, falling back to the main base set's \`Base <Parallel>\` figure.

Parallel rows now resolve only their own \`<Subset> <Parallel>\` odds, falling through the format preference order and tagging the figure with the format it came from (e.g. **Promo Silver Packs**); a parallel with no published odds in any format shows **—**. This matches how the set page has always rendered. For Darryn Peterson's 81BKC-62 the parallels now read 1:18 / 1:24 / 1:37 / 1:72 / 1:145 / 1:361 / 1:727 / 1:3,488.`,
    tags: ["feature"],
    setId: 896,
  },
  {
    id: "2026-27-topps-flagship-basketball-rookie-fix",
    title: "Rookie flag correction on 2026-27 Topps Flagship Basketball",
    date: "2026-11-12T18:00:00-08:00",
    summary:
      "Corrected rookie flags on Cooper Flagg and Dylan Harper (Fanatics Authentic Redemption FR-14 / FR-49); both are second-year players.",
    description: `## Rookie flag correction — Cooper Flagg and Dylan Harper

The official Topps checklist marked "Rookie" on exactly one card each for **Cooper Flagg** (FR-14) and **Dylan Harper** (FR-49) in the Fanatics Authentic Redemption subset, while all of their other cards in the set were unmarked. Both are 2025 draft picks now in their **second season**, so the marker is a copy error on those two lines, and it was carried into the seed.

Those two appearances are now cleared, so neither player shows the rookie chip on **2026-27 Topps Flagship Basketball**. Their site-wide rookie status is unchanged — both keep rookie-flagged cards across their 2025-26 Basketball sets.`,
    tags: ["checklist"],
    setId: 896,
  },
  {
    id: "2026-topps-allen-ginter-x-baseball-checklist",
    title: "2026 Topps Allen & Ginter X Baseball checklist + odds",
    date: "2026-11-12T12:00:00-08:00",
    summary:
      "2026 Topps Allen & Ginter X Baseball: 1,226 cards across 12 subsets with hobby pack odds, mini parallels, and 236 framed mini autographs.",
    description: `## 2026 Topps Allen & Ginter X Baseball — full checklist, parallels, and odds

**2026 Topps Allen & Ginter X Baseball** is live with all **1,226 cards** across **12 subsets**.

- **Base**: a **300-card** set (1–300), with the rookie class flagged.
- **Base variations** — **Base Minis** (the standard mini, listed on the odds sheet as the "Base Card Mini Sized Black Parallel"), **Chrome Variation** (100), and **Mini Chrome Variation** (100).
- **Numbered parallels**: **Red /5** and **Silver 1/1** on the Base Minis — the only two serial-numbered cards in the product.
- **Mini inserts**: 50 Ways to Say Hello (50), Musical Methods (20), Rookie Design Variations (20), N34 (50), N43 (20), and Wicked Power (30).
- **236 mini autographs** — **Mini Baseball Autographs** (177) and **Mini Non-Baseball Autographs** (59), each in three frame versions: Silver Frame Black, Black Frame Black, and Silver Frame Black Gold Ink.
- **Hobby pack odds** for every subset and all eight parallels.

Release is estimated for **2026-11-11**. Hobby boxes deliver **1 autograph** across eight cards per pack, 18 packs per box.`,
    tags: ["checklist", "odds"],
    setId: 912,
  },
  {
    id: "2026-topps-royalty-ufc-rarest-pulls-article",
    title: "New article: the rarest pulls and print run of 2026 Topps Royalty UFC",
    date: "2026-11-10T14:00:00-08:00",
    summary:
      "A breakdown of 2026 Topps Royalty UFC: who leads the checklist, the five hardest pulls on the odds sheet, and how many cards and hobby boxes the numbers add up to.",
    description: `## New article — 2026 Topps Royalty UFC by the numbers

Every card in **2026 Topps Royalty UFC** is serial numbered and every subset has published hobby odds, so the checklist can be solved like a set of equations. The new article walks through:

- **The checklist leader** — Islam Makhachev on 16 cards (14 autographs), with Ilia Topuria right behind.
- **The five rarest pulls**, ranked by the longest published odds, topped by the Dual Fighter Relic and Triple Autograph Platinums at 1:2,675.
- **How many cards exist** — roughly 131,000 serial-numbered cards across the base, parallels, and hits.
- **How many boxes** — about 12,000 hobby boxes, or 3,000 cases, triangulated from the odds sheet.

Read it on the [2026 Topps Royalty UFC article](/articles/2026-topps-royalty-ufc-rarest-pulls-and-print-run).`,
    tags: ["announcement"],
    setId: 911,
  },
  {
    id: "2026-topps-royalty-ufc-checklist",
    title: "2026 Topps Royalty UFC checklist + odds",
    date: "2026-11-10T13:00:00-08:00",
    summary:
      "2026 Topps Royalty UFC checklist: a 100-card base, 24 autograph and 16 relic subsets with three booklets, 104 numbered parallels, and hobby pack odds.",
    description: `## 2026 Topps Royalty UFC — full checklist, parallels, and odds

**2026 Topps Royalty UFC** is live with all **785 cards** across **32 subsets** in this Premium release.

- **Base**: a **100-card** set numbered to **/99**, with the rookie class flagged.
- **24 autograph subsets**, from the Royalty, Royal Precedence, Pursuit of Greatness, and Crowned Champions on-card signatures to the **Dual**, **Triple**, and **Welcome to the Club** multi-signature cards — **ten of them are also relics**, including Rookie Relic Autographs, the Regalia and Superior Relic Signatures, Royal Arms, Dual Fighter, and the USA 250 Patch Autographs.
- **16 relic subsets** in all, including Star Relics, Octagon Treasures, Grand Royal, Regalia, and the Rookie Jumbo Relics.
- **3 booklet cards** — Autographed Jumbo Relic Booklets, Letterman Booklet Autographs, and the 1/1 USA 250 Dual Patch Autographs Booklet.
- **Liquid Silver** anchors the lone insert, and promoter **Dana White**, UFC executive **Hunter Campbell**, and **Donald J. Trump** appear on the USA 250 and Dual Autographs cards as non-fighter subjects.
- **104 numbered parallels** across the base and insert ladders, plus **Hobby pack odds** for every subset and parallel.

Release is estimated for **2026-12-13**. Hobby boxes deliver **5 autographs, 3 relics, and 2 base cards** across ten cards per pack, four boxes per case.`,
    tags: ["checklist", "odds"],
    setId: 911,
  },
  {
    id: "2026-27-topps-hoops-basketball-checklist",
    title: "2026-27 Topps Hoops Basketball checklist",
    date: "2026-11-10T12:00:00-08:00",
    summary:
      "2026-27 Topps Hoops Basketball checklist: 300-card base with Highlights and All Stars, 22 inserts including the Finals Pursuit program, and 10 autograph subsets with rookie duals and triples.",
    description: `## 2026-27 Topps Hoops Basketball — full checklist

**2026-27 Topps Hoops Basketball** is live with all **1,115 cards** across **35 subsets**.

- **Base**: a continuous 300-card run as printed — **Base Cards** (1–260, with the 2026 rookie class flagged from #211), **Base Cards Highlights** (261–270), and **Base Cards All Stars** (271–300).
- **22 inserts**: Bounce House, Cathedral, Checkmate, Digitized, Elevation Nation, Hardwired, Hoopers, Hooptopia, Jam Packed, Kaleido Court, Net to Net, Next Episode, Oasis, Smooth Operators, and There It Is — plus the seven-tier **Finals Pursuit** program (First Round, Second Round, Semi Finals, The Finals, NBA Championship Players, the NBA Championship Team card, and the Final MVP) tracing the Knicks' title run.
- **10 autograph subsets**, including Base Hoops Signatures, Base Hoops Signatures Rookies, Curated Signatures, Hoops Hyper Signatures, Hoops Rookie First Signs, Hoops Rookie Signatures, and Hoops Signs, plus the **Hoops Rookie Duals**, **Hoops Rookie Triples**, and **Hoops Rookie Veteran Duals** multi-signature cards built around the 2026 draft class.

Release is estimated for **2026-12-10** across Hobby, Mega, Value, and Hanger configurations. Numbered parallels and pack odds are **To Be Announced** and will be added once Topps publishes them.`,
    tags: ["checklist"],
    setId: 910,
  },
  {
    id: "2026-topps-stadium-club-football-checklist",
    title: "2026 Topps Stadium Club Football checklist",
    date: "2026-11-08T12:00:00-08:00",
    summary:
      "2026 Topps Stadium Club Football checklist: 300-card base with Design Variations, 18 inserts, and 16 autograph subsets including Cosigners duals.",
    description: `## 2026 Topps Stadium Club Football — full checklist

**2026 Topps Stadium Club Football** is live with all **1,329 cards** across **37 subsets**.

- **Base**: a 300-card run — **Base Cards** (1–200, veterans and legends) and **Rookie** (201–300) — plus the 50-card **Design Variation** short-print set.
- **18 inserts**: Airspace, Angry Runs, Beam Team, Concentration, First Down, Framed Greatness, Ground Control, Homefield, In Case of Emergency, No Ceiling, Pure Focus, Ring Leaders, Stadium Credentials, Stadium Intros, Stadium Squad, Transparent Talent, Triumvirates, and Warp Speed.
- **16 autograph subsets**, including **Base Cards** and **Rookie Autographs**, the **Cosigners** and **Rookie Cosigners** dual signatures, Abstract, Ink Exposure, Legends of the Lens, Lonestar, Polaroids, and the on-card insert autographs.
- Legends are listed with their era's team as printed, and multi-team subjects (Tom Brady, Aaron Rodgers) appear on each of their teams.

Pre-order opens **2026-11-09** with an estimated release of **2026-12-09**. Box configuration, numbered parallels, and pack odds are **To Be Announced** and will be added once Topps publishes them.`,
    tags: ["checklist"],
    setId: 909,
  },
  {
    id: "2026-27-topps-flagship-basketball-print-runs",
    title: "2026-27 Topps Flagship Basketball: parallel print runs from the Education Sheet",
    date: "2026-11-05T13:00:00-07:00",
    summary:
      "2026-27 Topps Flagship Basketball: print runs added for the base, insert, and autograph parallel ladders published by Topps.",
    description: `## 2026-27 Topps Flagship Basketball — parallel print runs

Topps' Wave 2 Education Sheet published the three parallel ladders, so **184 parallels** across **2026-27 Topps Flagship Basketball** now show their print runs.

- **Base Cards**: Gold **/2026**, Black **/75**, Gold Rainbow **/50**, Wood **/25**, Black Holo Foil **/10**, Red Sandglitter **/5**, plus a new **First Card 1/1** (listed on the sheet with no pack odds).
- **Insert parallels**: Green **/99**, Yellow **/75**, Gold **/50**, Orange **/25**, Black **/10**, Red **/5**, FoilFractor **1/1** — including the Green Rainbow → Red Rainbow ladders carried by inserts and relics.
- **Autograph parallels**: the same Green **/99** → Red **/5** + FoilFractor **1/1** ladder.

The remaining parallels — the Diamante, Season Tip-Off, All-Star Game, Blackout and other tiers Topps hasn't numbered yet — stay unnumbered until a fuller list is published.`,
    tags: ["checklist"],
    setId: 896,
  },
  {
    id: "2026-27-topps-flagship-basketball-odds-parallels",
    title: "2026-27 Topps Flagship Basketball: pack odds across 14 formats + full parallel lineup",
    date: "2026-11-05T12:00:00-07:00",
    summary:
      "2026-27 Topps Flagship Basketball: pack odds for all 14 box formats and the full parallel lineup (print runs to follow).",
    description: `## 2026-27 Topps Flagship Basketball — pack odds and parallels

**2026-27 Topps Flagship Basketball** now carries pack odds across all **14 box formats** — Hobby, Jumbo, Hanger, Fat Pack, Value, Mega, Fanatics Value Blaster, Promo Silver Packs, Black Friday Value Blaster, Costco, the two **China** waves, All-Star Game Mega, and Sam's Club — alongside the complete **383-parallel** lineup.

- The full **Base** ladder (Gold, Black, Rainbow Foilboard, Wood and the rest) plus every insert and autograph subset, each with its per-format odds where Topps published them.
- **Format-exclusive** parallels are tagged — Hobby, Jumbo, Hanger, Value, Fanatics, Promo Silver, Black Friday, and All-Star Game Mega one-offs — and anything confined to the China market (either wave) is flagged **China Exclusive**.
- Print runs are **not yet published** for these parallels; they'll be added as soon as Topps releases the numbered list. The six retail/regional box configurations (Fat Pack, Promo Silver, Costco, both China waves, Sam's Club) are also **Configuration TBA** pending Topps.`,
    tags: ["odds"],
    setId: 896,
  },
  {
    id: "2026-topps-mint-disney-odds-parallels",
    title: "2026 Topps Mint Disney: Hobby & NYCC pack odds and numbered parallels",
    date: "2026-11-04T12:30:00-07:00",
    summary:
      "2026 Topps Mint Disney: Hobby and NYCC pack odds plus numbered parallels with print runs.",
    description: `## 2026 Topps Mint Disney — pack odds and numbered parallels

**2026 Topps Mint Disney** now carries full pack odds for both box types — **Hobby** and the **NYCC** New York Comic Con exclusive — alongside **65 numbered parallels** with their print runs.

- The **Bronze / Silver / Gold** base ladders each run **Sky Blue Foil /100** down through **Red Foil /5**, the Hobby-exclusive **Orange & Red Diamante** foils, a **FoilFractor 1/1** and a **Printing Plate 1/1**; **Platinum** base is numbered **/99** with the NYCC-exclusive **Blue & Red Electric Dots /10** and Hobby-exclusive **Black Diamante /10**.
- **Chrome Encased** (Bronze /100, Silver /75, Gold /50, Platinum /25), **Chrome Autographs**, **Minted in Magic /99**, **Minted Posters**, **Comic Cuts 1/1**, and **Sketch Cards** — with **Minted Sketch Cards** odds tracked as a second line.
- **All Hail The Pumpkin King** (Jack Skellington) is an NYCC exclusive, carrying its Black Lava /10, Red Lava /5, and SuperFractor 1/1 parallels on the NYCC odds only.`,
    tags: ["odds"],
    setId: 897,
  },
  {
    id: "2026-topps-cosmic-chrome-baseball-print-runs",
    title: "2026 Topps Cosmic Chrome Baseball: parallel print runs",
    date: "2026-11-04T12:00:00-07:00",
    summary:
      "2026 Topps Cosmic Chrome Baseball: print runs added to all numbered parallels.",
    description: `## 2026 Topps Cosmic Chrome Baseball — parallel print runs

Every **numbered parallel** in **2026 Topps Cosmic Chrome Baseball** now shows its print run — **103 numbered parallels** across the base ladder, inserts, and autograph subsets.

- The base Refractor ladder from **Magenta Cosmos /299** down through **Red Flare /5** and the **SuperFractor 1/1**, including the Hobby/Lunar-split odds already on the set.
- The **Lunar Eclipse Refractor /10** (Lunar-exclusive) is flagged as such on every subset it appears in.
- The three unnumbered base Refractors (Refractor, Nucleus, White Hole) stay unnumbered, and **Planetarium Black Eclipse** keeps no print run — Topps hasn't published one.`,
    tags: ["checklist"],
    setId: 886,
  },
  {
    id: "sold-comps-release-guard-2026-11-03",
    title: "Last Sold waits for release day",
    date: "2026-11-03T12:00:00-07:00",
    summary:
      "Last Sold now waits until a set has released before looking up prices, so credits aren't spent on products with no sales yet.",
    description: `## Last Sold now waits until a set has released

The **Last Sold** price lookup now checks a set's release date first. For a set that hasn't been out for a few days yet, the control shows **"Sales from <date>"** and makes no lookup — eBay has no sales to report until a product is actually on the market, so there is nothing to find and no reason to spend a lookup.

- Sets with no recorded release date are unaffected (treated as released).
- A real recorded sale always shows, even on a just-released set.
- Once a set has been out a few days, Last Sold works exactly as before.`,
    tags: ["feature"],
  },
  {
    id: "2025-26-topps-stadium-club-chrome-uefa-champions-league-checklist",
    title: "2025-26 Topps Stadium Club Chrome UEFA Champions League: full checklist",
    date: "2026-11-02T12:00:00-07:00",
    summary:
      "2025-26 Topps Stadium Club Chrome UEFA Champions League checklist with Hobby, Members Only, and Value Blaster box configurations and parallel print runs.",
    description: `## 2025-26 Topps Stadium Club Chrome UEFA Champions League — full checklist

The full **2025-26 Topps Stadium Club Chrome UEFA Champions League** checklist is live — **18 subsets** and **459 cards**, parsed from Topps' official checklist.

- A **100-card Chrome base** of current stars, rookies, and UCL legends (Cruyff, Maradona, Henry…), with the full Refractor ladder plus Hobby-only **Electric**, Members Only **Geometric**, and Value Blaster **Mini-Diamonds** parallel runs.
- **Ten inserts** — Say Cheese, That UCL Feeling, Debut Shots, Cup Hunters, Warp Speed, Postcard, Beam Team, Star Attitude, the **UCL Final Stadium** venue card (Puskás Aréna), and the one-card **The Grail** (Zlatan Ibrahimović).
- **Five autograph** subsets — Chrome, Behind the Lens, Dual, Classic Kits (/99), and Marks of Excellence (/99) — plus **Stadium Spirit** Seat Relics and Autographed Relics.
- **Three box configurations** — Hobby, Members Only, and Value Blaster — with numbered parallel print runs throughout.

Pack odds and the Members Only Champions Club / Image Variations subsets are still TBA from Topps and will be added when published.`,
    tags: ["checklist"],
    setId: 908,
  },
  {
    id: "2026-bowman-football-sapphire-edition-checklist",
    title: "2026 Bowman Football Sapphire Edition: full checklist",
    date: "2026-11-01T12:00:00-07:00",
    summary:
      "2026 Bowman Football Sapphire Edition: full checklist with Sapphire parallel print runs and hobby pack odds.",
    description: `## 2026 Bowman Football Sapphire Edition — full checklist

The full **2026 Bowman Football Sapphire Edition** checklist is live — a standalone Sapphire release built off 2026 Bowman Football. **11 subsets** and **608 cards**, parsed from Topps' official checklist and odds sheets.

- A **Sapphire Chrome base** — Chrome Prospects (BCP-1…201, Arch Manning at 201), Chrome NFL Base, and Chrome Rookie Base.
- **Inserts** Hidden Gems, Treasured Talent NFL, and Treasured Talent NIL.
- **Five autograph** subsets, including Sapphire Selections Autographs (NFL and NIL).
- **Sapphire parallel print runs** — Gold /50, White /30, Orange /25, Black /10, Red /5, and Padparadscha /1 — created per subset exactly where the odds sheet lists them, plus **hobby pack odds** for every base and parallel.

Hidden Gems' Emerald / Onyx / Ruby / Padparadscha print runs are not yet published and will be added when Topps releases them.`,
    tags: ["checklist"],
    setId: 907,
  },
  {
    id: "2026-topps-chrome-sapphire-tennis-checklist",
    title: "2026 Topps Chrome Sapphire Tennis: full checklist",
    date: "2026-10-28T12:00:00-07:00",
    summary:
      "2026 Topps Chrome Sapphire Tennis checklist added as its own set: 200-card Sapphire base, two autograph subsets, Sapphire Infinite and Hidden Gems (moved from Chrome Tennis).",
    description: `## 2026 Topps Chrome Sapphire Tennis — full checklist

**2026 Topps Chrome Sapphire Tennis** is now its own set — a separate Sapphire-edition product with its own box and parallel ladder, no longer folded into Chrome Tennis. **6 subsets** and **405 cards**, parsed from Topps' official Sapphire checklist (26TCTN).

- A **200-card Sapphire base** across Base Cards (1–100) and Base Cards II (101–200), sharing the Chrome checklist's numbering.
- Two autograph subsets — **Base Autographs I** and **Base Autographs II** — totaling **185 on-card signatures**.
- **Sapphire Infinite** and **Hidden Gems**, the two Sapphire-exclusive inserts, now live here where they belong — moved over from Chrome Tennis, whose checklist they were never part of.

Box configuration, pack odds, numbered parallel print runs, and the release date are still TBA from Topps and will be added when published.`,
    tags: ["checklist"],
    setId: 905,
  },
  {
    id: "2025-26-topps-stadium-club-basketball-checklist",
    title: "2025-26 Topps Stadium Club Basketball: full checklist",
    date: "2026-10-27T16:00:00-07:00",
    summary:
      "2025-26 Topps Stadium Club Basketball checklist: a 200-card base with Members Only and photo/design variations, the Stadium Club Collection sub-brand, 19 inserts, and 13 autograph subsets.",
    description: `## 2025-26 Topps Stadium Club Basketball — full checklist

The full **2025-26 Topps Stadium Club Basketball** checklist is live: **38 subsets** and **1,554 cards**, parsed from Topps' official final checklist.

- A **200-card base** — veterans, rookies, and legends (Seattle Supersonics and New Jersey Nets as printed) — with **Members Only**, **Rookie Photo**, and **Image / Design** variations alongside it.
- The **Stadium Club Collection** sub-brand (its own SBC and chrome SCA runs), plus **19 inserts** — Beam Team, Pure Focus, Triumvirates, The Main Stage, Net Effect, and more.
- **13 autograph** subsets, including **Cosigners** dual autographs, Fresh Frames, Ink Exposure, and Members Only Marks.

Pack odds, numbered parallels, case sizes, and the final release date are still TBA from Topps and will be added when published.`,
    tags: ["checklist"],
    setId: 904,
  },
  {
    id: "athlete-headshots-2026-10-27",
    title: "Player photos on athlete pages and the Athletes index",
    date: "2026-10-27T15:00:00-07:00",
    summary:
      "Player photos now appear on athlete pages and the Athletes index, and new sets get photos automatically when added.",
    description: `## Faces, not just initials

Athlete pages and the **Athletes** index now show a **player photo** whenever one is available — NBA, MLB, NFL, and UFC headshots — falling back to the sport-tinted monogram when there isn't a source.

- Every athlete's photo is the most recent one across all their sets, so it stays current as new releases are added.
- Photos were backfilled across the sets added since the spring, including the newest Football, Baseball, and Basketball checklists.
- New sets now pick up photos automatically: when a set is added, each player inherits a photo from their earlier cards, and new faces are matched to their league's headshot source.

Some sports — Racing, Golf, Soccer, Wrestling, Tennis, Hockey, Boxing, and the Olympics — don't have a photo source yet, so those keep the monogram.`,
    tags: ["feature"],
  },
  {
    id: "2026-topps-finest-formula-1-checklist",
    title: "2026 Topps Finest Formula 1: full checklist",
    date: "2026-10-27T13:00:00-07:00",
    summary:
      "2026 Topps Finest Formula 1 checklist: four-tier chrome base, die-cut inserts, autographs and relics.",
    description: `## 2026 Topps Finest Formula 1 — full checklist

The full **2026 Topps Finest Formula 1** checklist is live: **25 subsets** and **736 cards**, parsed from Topps' official checklist.

- A **four-tier chrome base** — Common, Uncommon, Rare, and the new **Super Rare** tier — covering current F1 drivers and their cars, team principals, F2 drivers, and 23 legends.
- **10 insert sets** including Finest Drivers, World's Finest, Nightmare Fuel, The Man, and the 3-card **The Grail**.
- **5 autograph** subsets (including Finest Duos dual signatures) and **5 relic** subsets, with Finest Autograph Relics carrying both.

Release date, pack odds, and numbered parallels are still TBA from Topps and will be added when published.`,
    tags: ["checklist"],
    setId: 903,
  },
  {
    id: "checklists-recently-added-2026-10-27",
    title: "Checklists: a Recently Added row, and cleaner results",
    date: "2026-10-27T12:00:00-07:00",
    summary:
      "New sets now appear in a Recently Added row at the top of Checklists for two weeks, and sets without card art are hidden from the grid.",
    description: `## The newest sets, right at the top

The **Checklists** page now opens with a **Recently Added** row:

- Every set added in the **last 14 days** shows up here first, newest first, each tagged with the day it was added (e.g. *ADDED OCT 23*).
- The row follows your **sport filter and search** just like the grid, and tucks away entirely when nothing is new.
- Those sets still keep their spot in **All Sets** by release date, with the usual *Recently Added* flag.

Sets that have **no card art yet** — empty placeholders with no checklist — are no longer shown in the grid, so the set count reflects what you can actually open.`,
    tags: ["feature"],
  },
  {
    id: "athlete-pages-2026-10-26",
    title: "Every athlete now has one page with all their cards",
    date: "2026-10-26T12:00:00-07:00",
    summary:
      "Every athlete, character, and creator now has one page with all their cards across every set — autographs, numbered parallels, rookie cards, teams, and cards by year — plus a browsable Athletes index.",
    description: `## One page per athlete, every card, every set

Every player, character, and creator now has a single master page that gathers **all of their cards across every set** — no more hopping set to set:

- A rail of **their sets** (search, re-sort by cards / autos / inserts / numbered / 1-1s, rookie-year filter) and tabs for **All Cards, By Set, Autographs, Numbered, Rookies, and Teams**.
- A top-line of **sets, total cards, autographs, numbered, 1/1s, and rookie cards**, plus **cards by set**, **teams on their cards**, **cards per year**, and their **hardest-to-pull** parallels.
- **Recent sales** fill in from cached Last-Sold lookups, and every card keeps a **Find on eBay** link.

Browse everyone from the new **Athletes** index — filter by sport (the Entertainment chip surfaces characters and creators), search by name, team, or league, flag **rookies**, and sort by most cards, newest sets, or trending. Each set's athlete page now links up to the master page, and the master page links back down to every set.`,
    tags: ["feature"],
  },
  {
    id: "live-breaks-spots-2026-10-24",
    title: "Live breaks: expand a break to see every spot and its price",
    date: "2026-10-24T15:00:00-07:00",
    summary:
      "Live breaks on set pages now expand to show every spot in a break with its price, sortable by price or name.",
    description: `## See every spot in a break, with its price

Each live break on a set page now expands to the **full list of spots** for sale:

- Tap **Show N spots** to open a grid of every active spot in that break — each one showing the **team or spot name** and its **price**, and linking straight to that eBay listing.
- Sort the spots by **price** (default) or **A–Z**, and reveal the rest when a break has more than 16.
- Breaks are now split by their **break number** when the breaker lists one, so each separate break stands on its own with its own spots and starting price.`,
    tags: ["feature"],
  },
  {
    id: "live-breaks-2026-10-24",
    title: "Live breaks on eBay: find a spot on the set and athlete pages",
    date: "2026-10-24T12:00:00-07:00",
    summary:
      "Set and athlete pages now surface live group breaks for sale on eBay — grouped by breaker, with a starting price and a link straight to the spots — plus a Whatnot option.",
    description: `## Live breaks — buy into a case break without leaving the page

Set pages now show **live group breaks for sale on eBay**, pulled from eBay's Box & Case Breaks category and grouped by breaker:

- Each break shows the **breaker and their feedback**, the **break format** (pick-your-team, random, mixer, case break…), how many **spots** are listed, the **starting price**, and when it was **listed** — with a link straight to the spots.
- On an athlete's page, the same breaks appear framed around that player: most spots are team or random breaks that don't name anyone, so breaking the set is itself how you pull them, and any listing that does name the player is flagged and sorted first.
- Prefer live video breaks? A **Whatnot** link sits alongside the eBay breaks.

Listings refresh in the background and whenever a page is viewed, so what you see is current. Checklist² may earn a commission on breaks you buy through these links.`,
    tags: ["feature"],
  },
  {
    id: "2026-topps-stadium-club-wwe-checklist",
    title: "2026 Topps Stadium Club WWE: checklist, parallels & odds",
    date: "2026-10-23T13:00:00-07:00",
    summary:
      "2026 Topps Stadium Club WWE: 26 subsets / 930 cards with 96 parallels and official Hobby, Value Blaster, and Mega odds; Base Chrome Autographs II awaits its checklist.",
    description: `## 2026 Topps Stadium Club WWE — checklist, parallels & odds

The full **2026 Topps Stadium Club WWE** checklist is live: **26 subsets** and **930 cards**, reconciled to Topps' official checklist and odds sheet.

- **96 numbered and unnumbered parallels** — from the 17-parallel Base rainbow (through Gold Rainbow Foilboard 1/1 and Printing Plates) to the Chrome refractors and the autograph parallel ladders.
- **Official pack odds in all three formats** — Hobby, Value Blaster, and Mega — stored exactly as Topps published them.
- **Box configurations** for all three formats, plus the autograph and relic-free Beam Team, Triumvirates, and Triumvirates Nicknames format restrictions.
- **Base Chrome Autographs II** is listed with its published odds and parallels; its card checklist is still TBA from Topps and will be filled in when released.`,
    tags: ["checklist"],
    setId: 902,
  },
  {
    id: "last-sold-limits-2026-10-23",
    title: "Last Sold: more checks per visitor, clearer limit messages",
    date: "2026-10-23T12:00:00-07:00",
    summary:
      "Last Sold lookups allow more checks per visitor each hour and now say whether a limit is hourly or daily.",
    description: `## Last Sold — higher per-visitor limit and clearer messages

The **Last Sold** price lookups on checklist rows now allow more checks per visitor in an hour, and each limit says what it means instead of one catch-all "paused" message:

- The per-visitor hourly allowance is higher, so clicking through a checklist in one sitting no longer trips a limit meant for heavy traffic.
- When a limit is reached, the row now says whether it's the **hourly** per-visitor limit ("try again in about an hour") or the shared **daily** budget ("back tomorrow"), and re-enables itself once the window passes.
- Cached prices never count against either limit, and the daily budget is unchanged.`,
    tags: ["feature"],
  },
  {
    id: "box-config-table-2026-10-22",
    title: "Box configuration is now a table on set pages",
    date: "2026-10-22T12:00:00-07:00",
    summary:
      "Box configuration on set pages is now a table: one row per format, a computed cards-per-box column, and clear marks where a figure hasn't been published.",
    description: `## Box configuration as a table

The **Box Configuration** section on each set's Overview tab is now a single table instead of a grid of cards — one row per box format, with columns for cards per pack, packs per box, a **computed cards per box**, boxes per case, and the per-box guarantee.

- Figures a manufacturer hasn't published show a clear **"—"** rather than a blank, so a missing number reads as "not yet published," not "zero."
- Formats appear in the same order as the pack-odds panel, so the two sections line up.
- On phones the table collapses to Format · Pack · Box · Case, with the per-box guarantee on its own line beneath each format.`,
    tags: ["feature"],
  },
  {
    id: "caching-2026-10-22",
    title: "Faster set pages with on-demand caching",
    date: "2026-10-22T12:00:00-07:00",
    summary:
      "Set, athlete, and team pages now serve straight from the CDN and refresh on demand when their data changes, so pages load faster and updates appear right after a sync.",
    description: `## Faster pages with on-demand caching

Set, athlete, and team pages are now cached at the edge and refreshed **on demand** rather than on a fixed timer:

- **Set pages** are cached indefinitely and re-rendered the moment their data changes — after a checklist sync, or when a sealed-box eBay offer is refreshed — so updates surface immediately instead of waiting out a cache window.
- **Athlete and team pages** render once and then serve from the CDN for up to seven days, self-healing within a week of any data change.
- The homepage, checklist index, and sets-coverage pages hold a 24-hour cache and are also refreshed on demand after each sync.

No content changed — pages just load faster and reflect updates sooner.`,
    tags: ["feature"],
  },
  {
    id: "2026-topps-heritage-football-odds",
    title: "2026 Topps Heritage Football: final checklist, parallels & odds",
    date: "2026-10-21T12:00:00-07:00",
    summary:
      "2026 Topps Heritage Football reconciled to Topps' final checklist, with 58 numbered parallels and official Hobby, Value, Mega, and Fat Pack pack odds. Fat Pack configuration TBA.",
    description: `## 2026 Topps Heritage Football — final checklist, parallels & odds

Reconciled **2026 Topps Heritage Football** against Topps' final checklist (three cards added) and attached the full parallel and odds picture:

- **58 numbered parallels** with published print runs — the Base border ladder (Bicentennial /200, Color of the Year /76) and the Chrome Variation refractor ladder (Blue /150 down to a SuperFractor 1/1), plus Holo inserts, Sparkle parallels, and the autograph/relic Red, Patch, and Border parallels (serial runs unpublished).
- **Official Topps pack odds** across **four formats — Hobby, Value, Mega, and Fat Pack** (new to this set) — 259 odds entries. Fat Pack's box configuration is not yet published, so it is listed as "Configuration TBA" so its odds can attach.

The Expansion insert lists only its Holo version on the odds sheet.`,
    tags: ["odds"],
    setId: 884,
  },
  {
    id: "2026-panini-par-three-liv-golf-checklist",
    title: "2026 Panini Par Three LIV Golf checklist added",
    date: "2026-10-21T12:00:00-07:00",
    summary:
      "2026 Panini Par Three LIV Golf: 21 subsets / 312 cards with 70 numbered parallels and per-card print runs, plus the hobby box config. Panini publishes no pack odds.",
    description: `## 2026 Panini Par Three LIV Golf — checklist & parallels

Added the full **2026 Panini Par Three LIV Golf** build — a slabbed, hits-only product (three graded cards per box). **21 subsets, 312 cards, 70 numbered parallels**, including the Base refractor-style ladder, the Clubhouse/Global/Prolific/Team Titan autograph lineups, Souvenir and Quad Team swatch relics, the five Cleat Peek swatch subsets, and the unnumbered Downtown inserts.

Because Panini numbers **each card individually**, the serial run varies within many subsets — those print runs are stored per card (e.g. Clubhouse Collection Signatures runs from /99 down to a /10), with the per-subset distribution noted. **Panini does not publish pack odds**, so there is no odds panel; the Purple FOTL parallels are tagged First Off The Line.`,
    tags: ["checklist"],
    setId: 901,
  },
  {
    id: "2026-topps-vault-disney-checklist",
    title: "2026 Topps Vault Disney checklist added",
    date: "2026-10-20T12:00:00-07:00",
    summary:
      "2026 Topps Vault Disney: an all-hits product — 22 subsets / 466 cards with 55 parallels and official per-pack odds (Pack #1 relics & sketches, Pack #2 autographs, box toppers). Releases October 21.",
    description: `## 2026 Topps Vault Disney — checklist, parallels & odds

Added the full **2026 Topps Vault Disney** build. There is **no base set** — every card is an autograph, relic, sketch, or box topper across **22 subsets and 466 cards**, with **55 numbered parallels** (Black /10, Red or Bronze /5, Gold 1/1, plus Immortal's Chrome refractor ladder).

Because a hobby box is two one-card packs plus a topper, Topps publishes odds **per pack slot**, so the odds are stored and shown that way — **Pack #1 (Relics & Sketches)**, **Pack #2 (Autographs)**, and **Box Topper** — rather than per box format.

Highlights: Disney Diamonds, the multi-actor Disney Duals and Triples autographs (each actor tagged with their character), Retro Blockbuster booklet autographs, Vault Relics prop relics, Gems of Wonder 1/1 autograph relics, Vault Cut Signatures, and the Premiere Sketch Cards (Pack #1) and Oversized Premiere Sketch Cards (box topper). The set **releases October 21, 2026**.`,
    tags: ["checklist"],
    setId: 900,
  },
  {
    id: "2026-topps-holiday-baseball-checklist",
    title: "2026 Topps Holiday Baseball checklist added",
    date: "2026-10-20T12:00:00-07:00",
    summary:
      "2026 Topps Holiday Baseball: 15 subsets / 640 cards with 52 numbered parallels and official Mega, Collector Tin, and Advent Calendar pack odds. Three autograph subsets await checklists. Releases October 21.",
    description: `## 2026 Topps Holiday Baseball — checklist, parallels & odds

Added the full **2026 Topps Holiday Baseball** build in one pass: **15 subsets, 640 cards, 52 numbered parallels** (print runs and box exclusivity from the product listing) and the official Topps odds sheet across **three formats — Hobby Mega Box, Collector Tin, and Advent Calendar**.

Highlights: the 200-card base run, the Mega-exclusive **Base Chrome Variation** refractor ladder (with an Advent-only Plaid Refractor ladder), four Holiday Variation SP/SSP subsets, the holiday inserts (Die-Cut Ornament, Hidden Elf, Making the Nice List, Oversized Die-Cut Ornament), Holiday Relics and the five character **Holiday Faux Relics** (Elf, Gingerbread Man, Mrs. Claus, Nutcracker, Santa Claus).

**Three autograph subsets — Base Autographs, Holiday Relic Autographs, and Holiday Faux Relic Autographs — have no published checklist yet**; their odds and parallels are stored so they render as soon as Topps posts the card lists. The set **releases October 21, 2026**.`,
    tags: ["checklist"],
    setId: 899,
  },
  {
    id: "data-cleanup-2026-10-17",
    title: "Data cleanup: subject names and roles normalized",
    date: "2026-10-17T12:00:00-07:00",
    summary:
      "Normalized the Fanatics Authentics Redemption Card subset name across four sets, aligned Winnie the Pooh's spelling across Disney sets, and corrected team and race subjects on 2025 Topps Chrome Formula 1 to their proper roles.",
    description: `## Data cleanup — batch 1

Three consistency fixes across the catalog:

- **Fanatics Authentics Redemption Card** — the redemption subset was stored under six different spellings. Normalized every set to the single canonical name (2026 Topps Series 1 Baseball, 2025-26 Topps Basketball, 2025 Topps Chrome Football, 2026 Topps Chrome Baseball, 2026 Topps Flagship Football, and 2026-27 Topps Flagship Basketball; 2026 Topps Chrome Football was already correct), rewriting the Flagship Football pack-odds key to match.
- **Winnie the Pooh** — 2026 Topps Mint Disney stored "Winnie The Pooh" with a capital T; aligned it to the spelling used across the other Disney sets so the character now links as one subject.
- **2025 Topps Chrome Formula 1 roles** — the ten constructor Team Logo cards are now tagged as teams and the nine Grand Prix / Tribute Collector's Edition cards as events, so they no longer appear in the driver (athlete) list.`,
    tags: ["data"],
  },
  {
    id: "2026-topps-chrome-football-checklist",
    title: "2026 Topps Chrome Football checklist added",
    date: "2026-10-16T12:00:00-07:00",
    summary:
      "2026 Topps Chrome Football: full checklist of 56 subsets / 2,367 cards with the First Day Issue box configuration. Release date, parallels, and odds to follow.",
    description: `## 2026 Topps Chrome Football — checklist

Added the complete **2026 Topps Chrome Football** checklist: **56 subsets and 2,367 cards** across the 300-card base, the 100-card Rookie run (301–400), the Lightboard Logo / Team Camo / Etch / Image variations, the retro-design inserts (1991 Topps Football, 2016/2017/2018 Chrome Football), and the full autograph and relic lineup including Dual Autographs, Chromographs, the Gold Shield auto-relic, and the 93-card Fanatics Authentics redemption checklist.

The **First Day Issue** box configuration is live (11 cards/pack, 12 packs/box, 3 autographs and 4 parallels guaranteed per box). **Release date is TBD**, and **parallels and pack odds are not yet published** — they'll be attached once the official odds sheet is out.`,
    tags: ["checklist"],
    setId: 898,
  },
  {
    id: "2026-topps-neon-marvel-odds",
    title: "2026 Topps Neon Marvel parallels + pack odds attached",
    date: "2026-10-15T12:00:00-07:00",
    summary:
      "2026 Topps Neon Marvel: 111 numbered parallels with print runs and official pack odds for Hobby, Value, Mega, Super Box, and the Super Box bonus pack.",
    description: `## 2026 Topps Neon Marvel — parallels + pack odds

Attached **111 numbered parallels** (print runs from the product listing, 5 unnumbered: the Rainbow, Sparkle, Diamante, Magenta, and Red & Blue foils) and the official Topps odds sheet (dated 2026-10-14) across **five formats — Hobby, Value, Mega, Super Box, and the Super Box bonus pack**. The base foil ladder runs from Rainbow through the FoilFractor 1/1, with the Sparkle family Hobby-exclusive, Diamante Retail-exclusive, Magenta Super Box-only, and Red & Blue exclusive to the Super Box bonus pack.

The **Super Box** and **Super Box Bonus Pack** formats were added to the box configuration (the bonus pack is where the Base Super Box Design Variation and Red & Blue foils live). Neon Villains is numbered /99 as a subset; the Chrome Neon Etch, Marvel Snap XL, and Base Super Box Design subsets are format-exclusive. Print runs are published, so parallels carry real runs.`,
    tags: ["odds"],
    setId: 879,
  },
  {
    id: "2026-topps-chrome-formula-1-odds",
    title: "2026 Topps Chrome Formula 1 pack odds attached",
    date: "2026-10-15T12:00:00-07:00",
    summary:
      "2026 Topps Chrome Formula 1: official Hobby, FDI, Value, and Mega pack odds attached from the Topps sheet, across the base ladder and inserts. Sapphire, Hongbao, and LogoFrac formats are listed on the sheet without odds; Women of the Paddock has published odds but no checklist; a few sheet parallels have no matching card yet.",
    description: `## 2026 Topps Chrome Formula 1 — pack odds

Attached the official Topps odds sheet (dated 2026-10-08) for **2026 Topps Chrome Formula 1** across the four formats that carry figures — **Hobby, First Day Issue, Value, and Mega** — with **1,187 odds entries** spanning the base Refractor ladder (replicated across all eleven base sub-groups), the insert parallels, and the autograph subsets. The **Molten Mercury** FDI tier was added to each base sub-group (print run not yet published). **The Grail** publishes per-card odds; its G-1 figure is stored as the subset's base odds with G-4/G-7 recorded in the subset notes.

**Print runs are unchanged** (the previously published parallel ladder stays intact). Three formats on the sheet carry no figures and are **not** added as box configurations — **Sapphire, Hongbao** (Hongbao already has a box config), and **LogoFrac**. **Women of the Paddock** appears on the odds sheet but has no checklist/subset yet, so no cards were created. A handful of sheet parallels have no matching card in the current checklist and their odds were not attached pending the cards: **Speed Wheels** (its full ladder), **Home Straight** (Blue/Purple RayWave + Checker Flag), **Suit Up** (Purple RayWave + Checker Flag), and **Chrome Autographs** (Molten Mercury).`,
    tags: ["odds"],
    setId: 878,
  },
  {
    id: "2026-topps-mint-disney-checklist",
    title: "2026 Topps Mint Disney checklist added",
    date: "2026-10-13T12:00:00-07:00",
    summary:
      "2026 Topps Mint Disney checklist added — 15 subsets / 442 cards, including 61 Chrome Autographs and 68 sketch artists. Releases November 4; parallels and pack odds to follow.",
    description: `## 2026 Topps Mint Disney

Added the full **2026 Topps Mint Disney** checklist: **15 subsets, 442 cards, 284 subjects**. The base set is tiered — **Bronze (1-50), Silver (51-75), Gold (76-100), and Platinum (101-125)** — each with a matching **Chrome Variation**, spanning the Disney, Pixar, and Disney Channel catalogs from Mickey & Friends to Toy Story 5, Zootopia 2, and Hoppers.

On the hit side: **Minted Posters** (film-poster cards), **Minted in Magic**, an **NYCC Exclusive** Jack Skellington, **61 Chrome Autographs** (voice actors signing as their characters, from Tom Hanks as Woody to Auli'i Cravalho as Moana), a **Clarence Nash Donald Duck Cut Signature**, a **Donald Duck and Friends Comic Cut** relic, and **68 sketch artists**.

**Parallels and pack odds are not published yet** and will be added when Topps releases them. **Releases November 4, 2026.**`,
    tags: ["checklist"],
    setId: 897,
  },
  {
    id: "2026-27-topps-flagship-basketball-checklist",
    title: "2026-27 Topps Flagship Basketball checklist added",
    date: "2026-10-13T12:00:00-07:00",
    summary:
      "2026-27 Topps Flagship Basketball checklist added — 64 subsets, 3,244 cards, and eight box configurations. Releases November 5; parallels and pack odds to follow.",
    description: `## 2026-27 Topps Flagship Basketball

Added the full **2026-27 Topps Flagship Basketball** checklist: **64 subsets, 3,244 cards, 360 subjects**. The **300-card base** set (45 rookies) is joined by a full **Base Cards Blackout** run and six base-numbered variation subsets (Clear, Golden Mirror Image I/II/III, Player Number, Team Color Border) plus **Base Facsimile Autographs**.

Inserts and programs include **The Flagship Collection** (Base, Project Rookie, Chrome Base, Break Point), the throwback **1981-82 Topps Basketball** and **1981-82 Topps Chrome** sets, and the usual deep insert run (All Kings, Bounce, Comic Court, Drivers, Levitation, Stars of the NBA, and more). The autograph and relic side is large: **Flagship Real One** autographs and relics on base numbers, the 1981-82 autograph sets, Contemporary Marks, Game Script, Rookie Photo Shoot autographs and duals, and relic sets from Impact Relics to Rookie Roundball Remnants.

**Eight box configurations** are listed — Hobby, Jumbo, Mega, Value, All-Star Game Mega, Black Friday Value Blaster, Fanatics Value Blaster, and Hanger. **Parallels and pack odds are not published yet** and will be added when Topps releases them. **Releases November 5, 2026.**`,
    tags: ["checklist"],
    setId: 896,
  },
  {
    id: "2026-27-topps-flagship-bundesliga-checklist",
    title: "2026-27 Topps Flagship Bundesliga checklist added",
    date: "2026-10-12T12:00:00-07:00",
    summary:
      "2026-27 Topps Flagship Bundesliga checklist added — 200-card base with Future Stars, 2. Bundesliga, and League Leaders groups, 18 inserts, 11 autograph subsets including Base Card Legend and Class of 75/76 autographs, and Base Card Relics. Pre-order opens October 13; release date, box configuration, parallels, and pack odds to follow.",
    description: `## 2026-27 Topps Flagship Bundesliga

Added the full **2026-27 Topps Flagship Bundesliga** checklist: **31 subsets, 877 cards**. The **200-card base** set runs the Bundesliga veterans and rookies 1-144, then the **Future Stars** (145-159), **2. Bundesliga Veterans and Rookies** (160-195), and **League Leaders** (196-200) groups, the last led by an FC Bayern München team card.

Eighteen inserts fill the middle of the checklist — **Global Gladiators, Beast Mode, Matchwinner, Stars of the Bundesliga, Chrome Icons, Vision, On Fire, Limited Edition, Kinetic, Ultra Beast Mode, Home Pitch, Prime Time, Tifo, All Kings, Diamond Rookies, Black Edge**, and the **Golden Spektrum** base and redemption sets. The signature side is deep: **eleven autograph subsets**, from **Base Card Autographs** (120) and **Matchwinner / Black Edge / On Fire / Vision / Stars of the Bundesliga / Future Stars** autographs down to **Base Card Legend Autographs** and the **Class of 75/76 Autographs**, plus **Base Card Relics**.

**Parallels, pack odds, and the box configuration are not published yet** and will be added when Topps releases them. **Pre-orders open October 13**; the release date is still to be announced.`,
    tags: ["checklist"],
    setId: 895,
  },
  {
    id: "2026-topps-x-street-fighter-checklist",
    title: "2026 Topps x Street Fighter checklist added",
    date: "2026-10-09T13:00:00-07:00",
    summary:
      "2026 Topps x Street Fighter checklist added — 17 characters with a six-tier foil parallel ladder and pack odds.",
    description: `## 2026 Topps x Street Fighter

Added the **2026 Topps x Street Fighter** checklist: a **17-card base set** of the fighters, from Akuma and Ryu to Chun-Li, Guile, M. Bison, and Zangief. Every base card carries a **six-tier foil parallel ladder** — **Rainbow Foil** (unnumbered), **Gold Foil /50, Orange Foil /25, Black Foil /10, Red Foil /5**, and the **FoilFractor 1/1** — with hobby pack odds attached for all six, from 1:2 Rainbow Foil down to 1:470 for the FoilFractor.

The product is a single 5-card pack (4 base cards and 1 parallel). **Release date and product link are to be announced** and will be added when Topps publishes them.`,
    tags: ["checklist", "odds", "box-config"],
    setId: 894,
  },
  {
    id: "2026-topps-midnight-football-checklist",
    title: "2026 Topps Midnight Football checklist added",
    date: "2026-10-09T12:00:00-07:00",
    summary:
      "2026 Topps Midnight Football checklist added — 100-card base, eight inserts, and eleven autograph subsets including Base Autographs, Rookie Horizon Signatures, and three autograph relic sets. Parallels and pack odds to follow when Topps publishes them; release date TBA (pre-order open).",
    description: `## 2026 Topps Midnight Football

Added the full **2026 Topps Midnight Football** checklist: **20 subsets, 651 cards, 184 subjects**. The **100-card base** set is joined by eight inserts — **Celestial Roots, Constellations, Dream Land, Earthshine, Insomnia, Night Night, Nightball, and Twilight** — with the dual-player Constellations cards split into one row per signer.

The hit lineup is deep for a 7-card box: **eleven autograph subsets**, led by **Base Autographs** (75 of the base subjects sign) and **Rookie Horizon Signatures**, plus **Countdown Calligraphy, Dark Matter Autographs, Horizon Signatures, Midnight Oil Marks, Stroke of Midnight Autographs, and Tenebrous Traces**, and three **autograph relic** sets — **Moonlit Materials Signatures, REM Relic Autographs, and Rookie Jersey Autographs**.

**Parallels and pack odds are not published yet** and will be added when Topps releases them. The **release date is TBA**; pre-orders opened October 9, 2026. Both Hobby and First Day Issue (FDI) box configurations are listed.`,
    tags: ["checklist", "box-config"],
    setId: 893,
  },
  {
    id: "2026-topps-mars-attacks-christmas-checklist",
    title: "2026 Topps Mars Attacks Christmas checklist added",
    date: "2026-10-08T12:00:00-07:00",
    summary:
      "2026 Topps Mars Attacks Christmas checklist added — 100-card base with a 13-tier parallel ladder, Headlines, Battle Ready, Cryptids Alliance, and Mars Invasion Chrome inserts, Caught in the Crossfire celebrity cards and autographs, Invasion Worn relics, box toppers, Present Rip cards, and 77 sketch artists; hobby pack odds attached.",
    description: `## 2026 Topps Mars Attacks Christmas

Added the full **2026 Topps Mars Attacks Christmas** checklist: **14 subsets, 316 cards, 56 parallels**. The **100-card base** set (50 painted invasion scenes plus the Characters A and B runs) carries a deep **13-tier parallel ladder**, from the unnumbered Red through Green /350, Candy Cane /299, and on down to Martian Blood /10, Snowcaps /5, and the 1/1 FoilFractor.

The inserts lean into the holiday-horror theme: **Headlines, Battle Ready, Cryptids Alliance, and Mars Invasion Chrome**, the **Caught in the Crossfire** celebrity cards (Jeff Goldblum, Will Smith, Mike Tyson, Dennis Rodman, Tony Hawk, Bill Nye and more) with their real **Autograph Variations**, printed-signature **Cryptids Alliance Facsimile Autographs**, manufactured **Invasion Worn Relics** (Santa's Suit, Reindeer Antler, Yeti Fur), **Greeting Card** and **Present Rip Card** box toppers with the **Present Mini Cards** inside, a **Lump of Coal** die cut, and **77 sketch artists**.

**Pack odds** are attached for the **Hobby** format from the Topps sheet, 65 keys across the base ladder, inserts, autographs, relics, box toppers, and sketch cards.`,
    tags: ["checklist", "odds", "box-config"],
    setId: 892,
  },
  {
    id: "2026-topps-allen-ginter-baseball-checklist",
    title: "2026 Topps Allen & Ginter Baseball checklist added",
    date: "2026-10-07T12:00:00-07:00",
    summary:
      "2026 Topps Allen & Ginter Baseball checklist added — 36 subsets, 2,815 cards, 67 parallels, and three-format pack odds (Hobby, Value Blaster, Fat Pack). The usual A&G mix: 300-card base with minis and chrome/metal/stained-glass variations, Rip and Double Rip cards, the N34/N43 and Career 250 inserts, framed mini and full-size relics, and a deep autograph run from Cut Signatures to Dynasty Autographed Patch Cards.",
    description: `## 2026 Topps Allen & Ginter Baseball

Added the full **2026 Topps Allen & Ginter Baseball** checklist: **36 subsets, 2,815 cards, 67 parallels**. The **300-card base** set carries its mini counterpart plus Daguerreotype, Tin Type, Chrome, Mini Chrome, Mini Metal, and Mini Stained Glass variations, with the Mini Exclusives Metal / Stained Glass / Wood as parallels. Insert staples return — **Rip Cards and Double Rip Cards, N34, N43, Career 250, Wicked Power, Uniform Countdown, 50 Ways to Say Hello, and Musical Methods** — alongside the non-baseball celebrity subjects A&G is known for.

The hit lineup is deep: **Framed Mini Relics, Full-Size Relics, and Lineup Card Relics**; **Cut Signatures and Relic Cut Signatures**; the big **Mini Baseball / Non-Baseball / Employee Autographs** runs; **Dual and Quintuple Autographs**; and the premium **Carte De Visite Autographs, Autograph Relics, Dual Autograph Relics, Autographed Lineup Card Relics, and Dynasty Autographed Patch Cards**.

**Pack odds** are attached across three retail formats — **Hobby, Value Blaster, and Fat Pack** — with 262 odds figures spanning the parallel ladder and insert hits, and Hobby/Retail exclusivity flagged where it applies.`,
    tags: ["checklist", "box-config", "odds"],
    setId: 891,
  },
  {
    id: "2026-bowman-chrome-baseball-chrome-prospects-print-runs",
    title: "2026 Bowman Chrome Baseball: Chrome Prospects print runs added",
    date: "2026-10-06T12:00:00-07:00",
    summary:
      "2026 Bowman Chrome Baseball: Chrome Prospects print runs added; other subsets to follow.",
    description: `## 2026 Bowman Chrome Baseball — Chrome Prospects print runs

Added print runs to the **Bowman Chrome Prospects** parallel ladder from the Topps product listing: **48 numbered parallels**, from the base Refractor /499 down through the Reptilian, Wave, Pulsar, and Shimmer tiers to Red /5 and the SuperFractor 1/1, plus the Hobby-exclusive Pulsar/Wave/Shimmer runs and the full Breaker-Delight-exclusive Geometric ladder (Geometric /499 to Red Geometric /5). The Snack-pack food refractors (Gum Ball, Sunflower Seeds, Peanuts, Popcorn) are flagged Snack Pack, and League LogoFractor, Chrome Shimmer, X-Fractor, and the Mega Lazer stay unnumbered. The Chrome Prospect Packfractor Variation is numbered /89.

The Sapphire tiers, Player Proof, and the Mega-box Mojo refractors on this subset stay unnumbered until their own listings arrive; **every other subset's print runs are still to follow**.`,
    tags: ["odds"],
    setId: 875,
  },
  {
    id: "2026-bowman-chrome-baseball-odds",
    title: "2026 Bowman Chrome Baseball pack odds added",
    date: "2026-10-06T12:00:00-07:00",
    summary:
      "2026 Bowman Chrome Baseball: full pack odds attached for Hobby, Breaker Delight, Sapphire, and Mega Box from the Topps sheet (Mega SE and EA share odds); Mega-exclusive Mojo and Lazer, Breaker-exclusive Geometric, and Sapphire-exclusive parallels flagged.",
    description: `## 2026 Bowman Chrome Baseball — pack odds

Attached the full Topps odds sheet for **2026 Bowman Chrome Baseball** across four box formats — **Hobby, Breaker Delight, Sapphire, and Mega Box** (the sheet's Mega Box SE and EA columns are identical and attach as one Mega key). 480 odds figures now sit on 270 parallels across the set, from the base Refractor ladder through the Hobby-only Pulsar/Wave/Shimmer tiers, the **Breaker-exclusive Geometric** refractors, the **Sapphire** parallels, and the **Mega-exclusive Mojo and Lazer** refractors — each flagged to its format.

Four Sapphire-only families on the Topps sheet — **Base Cards Image Variations, Bowman Sapphire Chrome Prospects Autographs, Sapphire Selections Autographs, and Hidden Gems** — have no matching subset in the checklist yet and remain unattached; they'll be added if the checklist gains those subsets. Print runs are not on the odds sheet and are unchanged.`,
    tags: ["odds"],
    setId: 875,
  },
  {
    id: "2025-panini-impeccable-liv-golf-checklist",
    title: "2025 Panini Impeccable LIV Golf checklist added",
    date: "2026-10-06T12:00:00-07:00",
    summary:
      "2025 Panini Impeccable LIV Golf checklist added — 50-card base and photo variations numbered /99, metal LIV and team logo cards, Stainless Stars, and 13 autograph and memorabilia subsets including Team Quad Autographs, with print runs on every card. Panini does not publish pack odds.",
    description: `## 2025 Panini Impeccable LIV Golf

Added the full **2025 Panini Impeccable LIV Golf** checklist: **22 subsets, 563 cards, 49 parallels**, every card carrying its print run. The **50-card base** and **Base Photo Variations** are numbered /99 with an eight-step parallel ladder (Silver /25 down to Platinum 1/1), joined by the metal **Gold / Silver LIV Logo** and **Team Logos** patch cards (1/1 and /30) and **Stainless Stars**.

The hit lineup runs deep for an 8-card box: **Stainless Stars Autographs**, **Canvas Creations, Impeccable Birdies / Fairways / Greens / LIV / Team Logos / Watercolor Signatures**, **Extravagance** and **LIV Luminaries Autographs**, the **Elegance Jumbo** and **Elegance Memorabilia Autographs** (auto + relic), **Impeccable Jumbo Memorabilia** and **Scorecard Swatches** relics, and the four-player **Team Quad Autographs** (/25). First Off The Line boxes add Green FOTL /4 autograph parallels. Players are LIV Golf stars — Rahm, DeChambeau, Koepka, Niemann, Mickelson — grouped by team.

**Panini does not publish pack odds**, so odds stay unlisted for this product.`,
    tags: ["checklist", "box-config"],
    setId: 890,
  },
  {
    id: "2026-panini-prizm-wnba-checklist",
    title: "2026 Panini Prizm WNBA checklist added",
    date: "2026-10-06T12:00:00-07:00",
    summary:
      "2026 Panini Prizm WNBA checklist added — 200-card base with 59 Prizm parallels and print runs, autographed base Prizms, ten inserts with full Prizm ladders, and Signatures, Prizmatrix Signatures, and Throwback Signatures autographs. Panini does not publish pack odds.",
    description: `## 2026 Panini Prizm WNBA

Added the full **2026 Panini Prizm WNBA** checklist: **17 subsets, 602 cards, 211 parallels** with print runs. The **200-card base set** carries 59 Prizm parallels — from the Silver base through numbered tiers like Mojo /25, Gold /10, the Seismic, Pulsar, Velocity, and Ice families, down to Gold Vinyl and Black Finite 1/1s — plus three First Off The Line parallels (Cherry Blossom /20, Lotus Flower /3, Plum Blossom /8) and a Premium Box Set /99.

Inserts span **Abstract, Color Blast, Dual Color Blast, Fearless, Fireworks, Fractal, Groovy, Kaleidoscopic, Sublime, Top Tier,** and the /15 **Top Selections**, most with their full 15-step Prizm ladder. On the signature side: autographed **Base Prizms** (Silver parent with Green, Mojo /25, Gold /10, Black /1), the **Signatures, Prizmatrix Signatures,** and **Throwback Signatures** sets, and the **Top Selections Triple Autographs** of Bueckers / Clark / Fudd /5.

**Panini does not publish pack odds**, so odds stay unlisted for this product.`,
    tags: ["checklist", "box-config"],
    setId: 889,
  },
  {
    id: "2026-topps-holiday-football-checklist",
    title: "2026 Topps Holiday Football checklist added",
    date: "2026-10-05T12:00:00-07:00",
    summary:
      "2026 Topps Holiday Football checklist added — 200-card base with Chrome, Holiday Back Short Print, and Holiday Spirit variations, four holiday inserts, 134 autographs, and Dear Santa rookie autographs. Parallels and pack odds to follow when Topps publishes them.",
    description: `## 2026 Topps Holiday Football

Added the full **2026 Topps Holiday Football** checklist: **10 subsets, 763 cards**. The **200-card base set** (rookies 151–200 flagged) is joined by three variations that reuse the base numbering — the **Chrome Variation**, the hard-signed-chase **Holiday Back Variation Short Prints**, and the **Holiday Spirit Variation** — plus four holiday inserts: **Hidden Elf, Snow Globe Moments, Deck the Fields, and Frozen Fields** (25 cards each).

On the hit side: **134 Autographs** (veterans and 40 rookies) and the **Dear Santa** rookie autograph set. Box configuration is set for the **Hobby mega box** (10 cards per pack, 10 packs per box) — look for the Base Holiday Variation Short Prints.

**Parallels and pack odds are not yet published** and will follow when Topps releases them.`,
    tags: ["checklist", "box-config"],
    setId: 888,
  },
  {
    id: "2026-topps-inception-football-checklist",
    title: "2026 Topps Inception Football checklist added",
    date: "2026-10-05T12:00:00-07:00",
    summary:
      "2026 Topps Inception Football: 16 subsets, 523 cards — a 200-card base with 50 rookies, Launch and Rookie Short Print inserts, and 13 autograph subsets including Provenance Patch, Rookie Jumbo Relic, Genesis, and the Dual Rookie Relic Autographed Book.",
    description: `## 2026 Topps Inception Football

Added the full **2026 Topps Inception Football** checklist: **16 subsets, 523 cards**. The 200-card base set (rookies 151–200 flagged) is joined by the **Launch** and **Rookie Short Prints** inserts and thirteen autograph subsets — Rookie Autographs and Variations, Inception Silver Signings, Dawn of Greatness (legends), Immersion, Charged Particles, Dual Rookie, and the NFL Draft Commissioner Combo — plus the autograph-relic hits: **Provenance Patch Autographs, Rookie Jumbo Relic Autographs, Genesis, the Dual Rookie Relic Autographed Book, and NFL First Milestone Autograph Relic**.

Box configuration is set for **Hobby and First Day Issue** (one autograph per 7-card box; FDI adds a Patch Autograph /22 and FDI /18 parallels). **Parallels and pack odds are not yet published** and will follow when Topps releases them.`,
    tags: ["checklist", "box-config"],
    setId: 887,
  },
  {
    id: "2026-topps-chrome-formula-1-parallels",
    title: "2026 Topps Chrome Formula 1 box config + numbered parallels",
    date: "2026-10-03T12:00:00-07:00",
    summary:
      "2026 Topps Chrome Formula 1: release dates (FDI Oct 9, Hobby Oct 15), full box configuration for Hobby, FDI, Mega, Value Blaster, and Hongbao, and numbered parallels across every subset — including Hobby-only Prism, Mega-only Checker Flag, and Blaster-only RayWave tiers.",
    description: `## 2026 Topps Chrome Formula 1 — box config + parallels

Added the configuration for **2026 Topps Chrome Formula 1**: two release dates — **First Day Issue October 9, Hobby October 15, 2026** — and full box breakdowns for **Hobby, First Day Issue, Mega, Value Blaster, and Hongbao**.

Every subset now carries its numbered parallels: the base Refractor ladder (Pink /250 down to Red /5, Full Grid /22, Printing Plates, SuperFractor 1/1) plus the **Hobby-only Prism**, **Mega-only Checker Flag**, and **Value-Blaster-only RayWave** tiers, applied across all eleven base subsets and the insert and autograph sets. Retail-exclusive inserts (Art du Grand Prix, Home Straight, Suit Up, The Grid) are flagged Mega + Value Blaster. Three Red /10 print runs are stored as Topps listed them (likely typos for /5) with a note.

Still to come: the **FDI Molten Mercury** and **Hongbao** (Red / Gold Flash / Stealth Foil / Kaleidoscope Foil) parallel lists, pack odds, and a checklist reconcile (Base 194 vs 200, Futuro 3 vs 4, Futuro Chrome Autographs 3 vs 4) once Topps publishes the full lists.`,
    tags: ["checklist", "box-config"],
    setId: 878,
  },
  {
    id: "2026-topps-cosmic-chrome-baseball-checklist",
    title: "2026 Topps Cosmic Chrome Baseball checklist added",
    date: "2026-10-02T12:00:00-07:00",
    summary:
      "2026 Topps Cosmic Chrome Baseball: 32 subsets and 890 cards — 200-card base, Constellation and Anti-Gravity variations, Dual and Triple Star Clusters, the ten-planet Planetary Pursuit inserts, five autograph sets, and Cosmic Explorers cut signatures — with Hobby and Lunar pack odds.",
    description: `## 2026 Topps Cosmic Chrome Baseball

Added the full **2026 Topps Cosmic Chrome Baseball** checklist: **32 subsets, 890 cards**. The 200-card base set is joined by the **Constellation** and **Anti-Gravity** variations, inserts spanning Stellar Stars, Forces of the Diamond, Extraterrestrial Talent, Launched Into Orbit, Stars in the Night, Stella Nova, Cosmic Dust, Mars Attacks MLB, Planetarium, StarFractor and Supernova, the **Dual** and **Triple Star Clusters** multi-player cards, and the ten-planet **Planetary Pursuit** chase (Sun 1:120 down to Pluto 1:28,000).

On the hit side: five autograph sets — Cosmic Chrome, Extraterrestrial Talent, Launched Into Orbit, Stellar Stars and Star Clusters Dual autographs — plus **Cosmic Explorers Cut Signatures** of astronauts and scientists (Armstrong, Aldrin, Einstein, Sagan and more). Full **Hobby and Lunar** pack odds are attached, with the Lunar-box-exclusive **Lunar Eclipse Refractor** parallels flagged. Print runs are unnumbered for now and will follow when Topps publishes them.`,
    tags: ["checklist", "odds", "box-config"],
    setId: 886,
  },
  {
    id: "2026-bowman-football-print-runs",
    title: "2026 Bowman Football print runs + Chrome RetroFractor Autographs",
    date: "2026-10-02T12:00:00-07:00",
    summary:
      "2026 Bowman Football: print runs added for every numbered parallel across all 47 subsets, and the previously sheet-only Chrome RetroFractor Autographs (Joe Anoa'I) is now in the checklist with its odds.",
    description: `## 2026 Bowman Football — print runs + a reconciled subset

Every numbered parallel in **2026 Bowman Football** now carries its print run — **447 numbered parallels** across all 47 subsets, from the base Paper and Chrome ladders (Refractor /499 down to SuperFractor 1/1) through the Reptilian, Shimmer, X-Fractor, Geometric, Mojo, and Crystal lines. Unnumbered tiers (Speckle, Mini-Diamond, the Geometric/Mojo/Refractor parents, and the parallel-free Etched In Glass variations) stay unnumbered.

We also reconciled the one subset held back during the odds pass: **Chrome RetroFractor Autographs** (Joe Anoa'I) is now in the checklist with its Gold /50 · Orange /25 · Black /10 · Red /5 · SuperFractor 1/1 parallels and full Hobby / FDI / Breaker Delight / Jumbo / Value odds. Joe Anoa'I was also added to the non-autograph Base Chrome RetroFractor subset alongside Walter Payton, matching the product listing.`,
    tags: ["checklist", "odds"],
    setId: 874,
  },
  {
    id: "2026-topps-chrome-star-wars-checklist",
    title: "2026 Topps Chrome Star Wars checklist added",
    date: "2026-10-01T12:00:00-07:00",
    summary:
      "2026 Topps Chrome Star Wars: 29 subsets and 1,482 cards — 182 actor autographs, 41 duo and triple autographs, 173 sketch artists, and the 200-card Aurebesh, HothFractor, and Printing Plate sets — with full pack odds for Hobby, Breaker Delight, Value Blaster, and Sapphire.",
    description: `## 2026 Topps Chrome Star Wars

Added the full **2026 Topps Chrome Star Wars** checklist: **29 subsets, 1,482 cards**. The 200-card Base set is joined by its three parallel-style 200-card companions — **Aurebesh**, the /5 **HothFractor**, and the 1/1 **Printing Plate Book Cards** — plus inserts spanning Andor Season 2, Star Wars: Visions Season 3, The Mandalorian & Grogu, Oblivion, Cosmic Crystals, Galaxy's Cutest, and more.

On the hit side: **182 Characters Autographs** (signed by the actors), the **Andor / Mando & Grogu / Visions** autograph subsets, **22 Duo** and **19 Triple** autographs, and **173 sketch artists**. Every numbered parallel carries its print run and the full Refractor ladder through SuperFractor 1/1, with **Breaker Delight–exclusive** Geometric parallels, **Value-exclusive** RayWave, and the **Sapphire-exclusive** tiers flagged.

Full pack odds are attached across **Hobby, Breaker Delight, Value Blaster, and Sapphire** (451 odds figures). The **Super Box Design Variation** checklists and the **Kyber Carvings** Sapphire subsets will follow when Topps publishes them.`,
    tags: ["checklist", "odds", "box-config"],
    setId: 885,
  },
  {
    id: "last-sold-prices",
    title: "Last sold prices on checklist rows",
    date: "2026-10-01T12:00:00-07:00",
    summary:
      "Every card row on a set page now has a \"Last sold\" control that looks up recent eBay sold listings and shows the most recent sale price, the sale date, and a link to the listing.",
    description: `## Last sold prices

Every card row on a set page now has a **"Last sold"** control. Click it and we look up recent eBay sold listings for that card and show the most recent sale price, the sale date, and a **"View on eBay"** link to the listing. An info icon explains whether a sale was an auction, Buy It Now, or an accepted Best Offer. Once a card has been priced, every visitor sees the price with no waiting. Sold data comes from eBay sold listings via sold-comps.`,
    tags: ["feature", "sets"],
  },
  {
    id: "2025-26-topps-pristine-basketball-odds",
    title: "2025-26 Topps Pristine Basketball pack odds + hit parallels added",
    date: "2026-09-30T12:00:00-07:00",
    summary:
      "2025-26 Topps Pristine Basketball: Hobby, First Day Issue, and Instant Wax pack odds attached from the Topps sheet (331 figures); the 50 autograph and autograph-relic hit parallels created; FDI-exclusive and Instant-exclusive tiers flagged; Popular Demand marked Hobby + Instant.",
    description: `## 2025-26 Topps Pristine Basketball — three-format odds + hit parallels

Attached the official Topps odds sheet to **2025-26 Topps Pristine Basketball** across all three box formats: **Hobby, First Day Issue, and Instant Wax** (331 odds figures, 19 subsets). A dedicated **First Day Issue** box config was added mirroring Hobby (7 cards/pack, 6 packs, 3 encased hits per box).

The **50 hit-subset parallels** that ship in the encased autographs and autograph relics are now in the checklist — the Aqua→Black ladders on Pristine Autographs and Pristine Rookie Autographs, the Red/Black pairs on the dual and personal-endorsement autos, the SuperFractors on Mark of the Moment and Italics, and the Purple→Black + FDI Molten Mercury tiers on both Pristine Pieces relic subsets. **FDI-exclusive** parallels (FDI Fourth Quarter, FDI In the Paint, FDI Molten Mercury) and the **Instant-exclusive** Teal and Black Glitter are flagged, and **Popular Demand** is marked Hobby + Instant. Print runs on the new hit parallels are pending (not on this sheet); existing numbered print runs are unchanged.`,
    tags: ["odds"],
    setId: 882,
  },
  {
    id: "2026-bowman-football-odds",
    title: "2026 Bowman Football pack odds added (six formats)",
    date: "2026-09-30T12:00:00-07:00",
    summary:
      "2026 Bowman Football: full pack odds attached across Hobby, FDI, Breaker, Jumbo, Mega, and Value from the Topps sheet; format-exclusive parallels (Mojo, Geometric, X-Fractor, FDI Refractor, FireFractor, Mini-Diamond) flagged; Mega-only and Value-only subsets marked.",
    description: `## 2026 Bowman Football — six-format pack odds

Attached the official Topps odds sheet to **2026 Bowman Football** across all six box formats: **Hobby, First Day Issue, Breaker Delight, Jumbo, Mega, and Value** (1,796 odds figures). 494 parallels were created — the full Refractor and Reptilian/Shimmer ladders through SuperFractor, plus the **format-exclusive** tiers now flagged: **Mega-only** Mojo and FireFractor, **Breaker-only** Geometric, **Jumbo-only** X-Fractor and Gridiron, **FDI-only** FDI Refractor, and **Hobby-only** Mini-Diamond.

Mega-only subsets (Mega Rookies, Mega Prospects) and Value-only subsets (the Paper Autographs) are flagged so the checklist reflects where each lives, along with the Hobby/FDI/Breaker/Jumbo-only Dual and Triple autographs. Box configs for **Breaker Delight, Jumbo, Mega, and Value are pending** (keys added so odds attach; numbers to follow). One sheet subset, **Base Chrome RetroFractor Autograph**, has no checklist in the DB yet, so its odds were held back for reconciliation when a checklist source appears. Print runs are unchanged (not on this sheet).`,
    tags: ["odds"],
    setId: 874,
  },
  {
    id: "2026-topps-chrome-tennis-odds",
    title: "2026 Topps Chrome Tennis pack odds + print runs added",
    date: "2026-09-30T12:00:00-07:00",
    summary:
      "2026 Topps Chrome Tennis: full Hobby, Breaker Delight, and Value Blaster pack odds attached from the Topps sheet, print runs added for every numbered parallel; Breaker-only Geometric and Value-only RayWave/Shimmer parallels added; six autograph subsets flagged Hobby/Breaker only.",
    description: `## 2026 Topps Chrome Tennis — odds + print runs

Attached the official Topps odds sheet to **2026 Topps Chrome Tennis** across all three box formats: **Hobby, Breaker Delight, and Value Blaster**. 153 parallels were created with their print runs — the Base and autograph Refractor ladders (through SuperFractor 1/1), the FrozenFractor (numbered /5 and lower), the **Breaker-only Geometric** parallels, and the **Value-only RayWave and Shimmer** tiers. The full base ladder covers both base subsets (Base Cards I and II).

The six premium autograph subsets — World Number 1, Courtscripts, Dual, Aces, and Youthquake Signatures plus Clay Court Masters — are **numbered /25 and flagged Hobby/Breaker only** (no Value). Two sheet artifacts were handled per the source: the "1:0" Value entries for Prism and Negative Refractors were dropped (not real rates), and the combined FrozenFractor figure (1:476) is stored on the single FrozenFractor row. **The Breaker Delight box configuration is still pending** and will be filled when Topps publishes it. Releases September 30, 2026.`,
    tags: ["odds", "checklist"],
    setId: 873,
  },
  {
    id: "2026-topps-mls-chrome-reconcile",
    title: "2026 Topps MLS Chrome reconciled + Hobby/Value/Mania odds",
    date: "2026-09-29T12:00:00-07:00",
    summary:
      "2026 Topps MLS Chrome checklist reconciled against the Topps PDF — 50 cards added, full Hobby, Value, and Mania pack odds attached, format exclusivity flagged per subset.",
    description: `## 2026 Topps MLS Chrome — reconciled

Reconciled the **2026 Topps Chrome Major League Soccer** checklist against the official Topps PDF: **50 cards added**, including the previously missing Chrome Anime subset (Müller A-4 and the rest), the Topps x Sesame Street inserts, the MLS Country Patch Autographed Relic Cards, and the second sides of the Chrome Dual and National Pairings dual autographs (now fully bidirectional).

**Full pack odds are attached for all three formats — Hobby, Value, and Mania** — with each parallel and base version keyed per format and format exclusivity flagged on every card (Mania-only autographs, Hobby-only patches, and so on). The **Mania box configuration** is now published: 12 cards per pack, 1 pack per box, 5 boxes per case, with 4 encased autographs per box. Numbered print runs for the newly added parallels are still to come.`,
    tags: ["checklist", "odds"],
    setId: 867,
  },
  {
    "id": "257-heritage-football-article",
    "title": "New Article: 2026 Topps Heritage Football",
    "date": "2026-09-25T00:00:00Z",
    "summary": "Published article: Which Box of 2026 Topps Heritage Football Should You Buy? A box-by-box comparison plus the 1976 tribute inserts, the variation chase, and where the hits are.",
    "description": `## 2026 Topps Heritage Football
  
  Value vs Mega vs Hobby broken down box by box, plus the 1976 tribute inserts (All Pro Series, The Expansion), the 550-card variation chase, the most-loaded rookies, and the Walter Payton redemption program.`,
    "tags": [
      "announcement"
    ],
    "setId": 884
  },
  {
    id: "2026-topps-heritage-football-checklist",
    title: "2026 Topps Heritage Football checklist added",
    date: "2026-09-25T12:00:00-07:00",
    summary:
      "2026 Topps Heritage Football checklist added — 30 subsets, 1,468 cards including the full Chrome Variation and six other base variation sets; box configs for Value, Mega, and Hobby. Parallels and pack odds to follow when Topps publishes them.",
    description: `## 2026 Topps Heritage Football

The **2026 Topps Heritage Football** checklist is live: **30 subsets, 1,468 cards**. The 400-card base set is joined by the full Chrome Variation reprint and six more base-variation sets (No Name, Image, Legend, Flipped Helmet, Black and White, Alternate Jersey), plus inserts (New Age Performers, All Pro Series, Through the Years, Sweetness, The Expansion) and a deep autograph and relic program — Founding Era Ink, Heritage Rookie Autographs, Real One Autographs and Rookie Autographs, Classic Renditions, the Gridiron/Locker Room/Rookie Lineage relic and autograph-relic sets, five Walter Payton Cut Signatures, and the 34-card Walter Payton Rookie Redemption for graded 1976 Topps rookies.

**Box configs are set for Value, Mega, and Hobby.** Parallels are not created yet — Topps has not published the tiers (including the Value/Mega Sparkle exclusives) or pack odds, so those will be attached when available. Releases October 21, 2026.`,
    tags: ["checklist", "box-config"],
    setId: 884,
  },
  {
    "id": "256-royalty-premier-league-article",
    "title": "New Article: 2026 Topps Royalty Premier League",
    "date": "2026-09-24T00:00:00Z",
    "summary": "Published article: What Are You Actually Getting in a Box of 2026 Topps Royalty Premier League? The odds sheet decoded, the players who carry the checklist, and the cards worth chasing.",
    "description": `## 2026 Topps Royalty Premier League
  
  The hobby odds sheet decoded: where your six autographs and two relics per box actually come from, the most-loaded players (Ngumoha, Haaland, Salah), how four clubs own the checklist, and the hardest cards to hit.`,
    "tags": [
      "announcement"
    ],
    "setId": 883
  },
  {
    id: "2026-topps-royalty-premier-league-checklist",
    title: "2026 Topps Royalty Premier League checklist added",
    date: "2026-09-24T12:00:00-07:00",
    summary:
      "2026 Topps Royalty Premier League checklist added — 26 subsets, 431 cards, 158 numbered parallels with full Hobby pack odds; box config for Hobby (1 pack, 10 cards, 6 autographs, 2 relics).",
    description: `## 2026 Topps Royalty Premier League

The **2026 Topps Royalty Premier League** checklist is live: **26 subsets, 431 cards**. A 100-card base set (numbered /60) anchors a hit-heavy premium product — Regalia Relics, Relic Jewels and Premier League Elite Relics; the autograph program (Royalty Autographs, Crowned Champions, King for a Day, Superior Signatures, Imperial Ink, Crown Duals); relic-autograph sets including the Autograph Jumbo Relic Booklet; and legend-driven chases like Bow to Greatness and A Royal Miracle.

**158 numbered parallels are attached with full Hobby pack odds** — the Copper/Gold/Royal Blue/Red/Black/Green/Tyrian Purple ladder up to Platinum 1/1, plus the dual Platinum Manufacturer/Club Logo cards and the Instant-style Liquid Gold 1/1. Managers (Wenger, Mourinho, Guardiola, Arteta) are stored as coaches. Box config is set for the single Hobby format (1 pack of 10 cards, 6 autographs and 2 relics per box). Releases September 24, 2026.`,
    tags: ["checklist", "odds", "box-config"],
    setId: 883,
  },
  {
    "id": "255-pristine-basketball-article",
    "title": "New Article: 2025-26 Topps Pristine Basketball",
    "date": "2026-09-23T00:00:00Z",
    "summary": "Published article: What Should Collectors Chase in 2025-26 Topps Pristine Basketball? A checklist breakdown of the most-loaded players, rarest parallels, team counts, and where the autographs are.",
    "description": `## 2025-26 Topps Pristine Basketball
  
  A data breakdown of the new all-numbered Pristine release: the most-loaded players (the Flagg/Harper/Knueppel rookie trio lead with 14 cards each), the stars with no autograph in the product, the nine-card Pristine Pair duals, and team-by-team hit counts.`,
    "tags": [
      "announcement"
    ],
    "setId": 882
  },
  {
    id: "2025-26-topps-pristine-basketball-checklist",
    title: "2025-26 Topps Pristine Basketball checklist added",
    date: "2026-09-23T12:00:00-07:00",
    summary:
      "2025-26 Topps Pristine Basketball checklist added — 19 subsets, 717 cards, 78 numbered parallels; box configs for Hobby/FDI and Instant Packs. Pack odds and autograph parallels to follow when Topps publishes them.",
    description: `## 2025-26 Topps Pristine Basketball

The **2025-26 Topps Pristine Basketball** checklist is live: **19 subsets, 717 cards**. A 150-card base set (every base card serial-numbered /99) sits alongside a hit-driven lineup — Pristine Autographs, Rookie Autographs, Personal Endorsements, Mark of the Moment, Italics, and the Pristine Pieces autograph-relic program, plus Dual Autographs and inserts (Stacked, Forever, Clean Court, Mixtape, Grandmaster, Monogram, Impact Frame and more).

**78 numbered parallels** are attached — the Base rainbow (Refractor through SuperFractor 1/1, including the Instant Packs-exclusive Teal and Black Glitter tiers) and a seven-tier ladder on each of the nine inserts. **Box configs are set for Hobby/FDI and Instant Packs.** Pack odds are not yet published, and Topps has not released parallel tiers for the autograph and autograph-relic subsets, so both will be attached when available. Releases September 24, 2026.`,
    tags: ["checklist", "box-config"],
    setId: 882,
  },
  {
    "id": "254-triumphant-tennis-article",
    "title": "New Article: 2026 Topps Triumphant Tennis",
    "date": "2026-09-21T00:00:00Z",
    "summary": "Published article: 2026 Topps Triumphant Tennis, a checklist breakdown of the all-numbered set — card counts, versions per player, and the rarest pulls.",
    "description": `## 2026 Topps Triumphant Tennis
  
  A breakdown of the second-year, fully serial-numbered tennis set: six players appear in all five subsets, every base card is **/99**, and the new **Grand Slam Quads** exist only as 1/1s. Includes card counts, versions to chase per player, and the rarest pulls.`,
    "tags": [
      "announcement"
    ],
    "setId": 881
  },
  {
    id: "2026-topps-triumphant-tennis-checklist",
    title: "2026 Topps Triumphant Tennis checklist added",
    date: "2026-09-21T12:00:00-07:00",
    summary:
      "Added the 2026 Topps Triumphant Tennis checklist — 5 subsets / 120 cards with numbered parallels and official Hobby pack odds. Releases November 17.",
    description: `## 2026 Topps Triumphant Tennis

The **2026 Topps Triumphant Tennis** checklist is live: **5 subsets across 120 cards**. Every base card is serially numbered to **/99**, matched by a 50-card Base Autographs set, and topped by the multi-signature chase — **Dynamic Doubles** (two signers), **Triumphant Trios** (three) and **Grand Slam Quad Autographs** (four signers, FoilFractor 1/1 only). The lineup spans today's stars (Alcaraz, Świątek, Sabalenka, Gauff, Sinner-era rivals) alongside legends from Borg and Graf to Sampras and Navratilova.

**Official Hobby pack odds and the full numbered parallel ladder are attached** — Trophy Gold, Grass/Clay/Hard Court, Tennis Ball Yellow, Black Net, Racket Red and FoilFractor foils, each with its print run (27 parallels in all). Releases November 17, 2026.`,
    tags: ["checklist"],
    setId: 881,
  },
  {
    id: "2025-26-topps-museum-uefa-club-competitions-checklist",
    title: "2025-26 Topps Museum Collection UEFA Club Competitions checklist added",
    date: "2026-09-18T12:00:00-07:00",
    summary:
      "Added the 2025-26 Topps Museum Collection UEFA checklist — 35 subsets / 686 cards, with Hobby and Hat-Trick pack odds attached from the official sheet. Print runs to follow.",
    description: `## 2025-26 Topps Museum Collection UEFA Club Competitions

The **2025-26 Topps Museum Collection UEFA Club Competitions** checklist is live: **35 subsets across 686 cards**. A 100-card base set is backed by a deep autograph, relic and autograph-relic program — Archival, Showpiece, Museum Framed and Marbleized autographs; the on-card Legendary Ink and Marks of Excellence; jumbo relics, boot and lace relics, nameplate and UEFA Foundation patches; and the multi-signature centerpieces: Archival Dual and Hat-Trick Triple Autographs plus the ten-subject Supreme Script and Supreme Materials book cards.

**Official pack odds are attached for both the Hobby and Hat-Trick box formats.** Numbered print runs are not yet published, so the **115 parallels** (Gold, Sapphire, Amethyst, Ruby, Turquoise, Blue Topaz, Black Diamond, Diamond, Emerald and more) are recorded without serial numbers for now and will be updated when Topps releases the numbered list. Releases September 18, 2026.`,
    tags: ["checklist"],
    setId: 880,
  },
  {
    id: "2025-26-topps-definitive-basketball-odds",
    title: "2025-26 Topps Definitive Basketball pack odds + parallels added",
    date: "2026-09-18T12:00:00-07:00",
    summary:
      "Official pack odds for Hobby and First Day Issue, plus 114 numbered parallels, attached across all 27 autograph and relic subsets.",
    description: `## 2025-26 Topps Definitive Basketball — official odds

The official Topps odds sheet is now attached for **2025-26 Topps Definitive Basketball**, covering both the **Hobby** and **First Day Issue (FDI)** box formats across all **27 autograph and relic subsets**.

Each subset's numbered parent print run is recorded (\`/35 or less\`, \`/10\`, or \`1/1\`), and the full parallel ladder — **Orange /25, Pink /15, Black /10, Red /5, Blue /2, Gold 1/1** — is stored with its print run and per-format odds (**114 parallels** in total). The First Day Issue Rookie Patch Autograph parallel is included as an FDI-only pull, and the Hobby-only Gold parallels on the Dual, Dual Rookie, Legendary, Triple and Triple Rookie autographs are flagged as such. Where the Hobby and FDI columns differ, the official sheet's value is used.`,
    tags: ["odds"],
    setId: 868,
  },
  {
    id: "2026-topps-neon-marvel-checklist",
    title: "2026 Topps Neon Marvel checklist added",
    date: "2026-09-16T12:00:00-07:00",
    summary:
      "Added the 2026 Topps Neon Marvel checklist — 846 cards across 20 subsets, plus box configs. Releases October 14; parallels and pack odds to follow.",
    description: `## 2026 Topps Neon Marvel

The debut **2026 Topps Neon Marvel** checklist is live: **846 cards across 20 subsets**. The base program spans four 200/100/20-card variations (Base, the Hobby-exclusive Chrome Neon Etch Base Variation, the Marvel Rivals Image Variation short print, and the Super Box-exclusive Base Super Box Design Variation), backed by character inserts (Glow Up, Friendly Neighborhood Spider-Man, Pet Avengers Assemble, Marvel Snap, Neon Heroines/Villains/Tarots and the lenticular Marquee Motion), artist-driven sets (Manga Madness with Rose Besch and Leirix, Marvel Murals by Tristan Eaton), the 136-card Sketch Cards, and the autograph program — Manga Madness Autograph Variation, Friendly Neighborhood Spider-Man Voice Actor Autographs, and the Giant Sized Booklet Autographs.

**Releases October 14, 2026.** Box configs are attached for Hobby, Mega and Value. Topps has not yet published parallels (the Sparkle Foil and Diamante Foil families) or pack odds, so those are not attached yet and will be added when the sell sheet arrives.`,
    tags: ["checklist"],
    setId: 879,
  },
  {
    id: "2026-topps-chrome-formula-1-checklist",
    title: "2026 Topps Chrome Formula 1 checklist added",
    date: "2026-09-14T12:00:00-07:00",
    summary:
      "Added the 2026 Topps Chrome Formula 1 checklist — 565 cards across 21 subsets (the base checklist split into its 11 sub-groups). Pre-orders open September 15; parallels, pack odds and box configs to follow.",
    description: `## 2026 Topps Chrome Formula 1

The **2026 Topps Chrome Formula 1** checklist is live: **565 cards across 21 subsets**. The base checklist is split into its 11 Topps sub-groups (F1/F2/F3 Drivers, F1 Cars, Grand Prix Winners, Grand Prix Driver of the Day, Award Winners, Legends, Duo Cards, Team Logo Cards, Team Principals), alongside chase inserts (Speed Wheels, Helmet Collection, Dancing in the Rain, Suit Up, Home Straight, Genesis, The Grid, Helix, Abu Dhabi at Night, Chrome Anime, Art du Grand Prix, The Grail and more) and the autograph program — Chrome Autographs, Futuro Chrome Autographs, Vuelta 1 Autographs, Podium Triple Autographs (three signers per card) and the F1 Debut Patch Autograph.

**Pre-orders open September 15, 2026.** Topps has not yet published parallels, pack odds or box configuration, so those are not attached yet and will be added when the sell sheet arrives.

A few Topps-listed cards are still **TBD** and are not stored until confirmed: base #72–88 (17 cards), 9 Chrome Autographs, FUT-4 in both Futuro subsets, and 11 unnumbered insert cards whose subset Topps has not yet named.`,
    tags: ["checklist"],
    setId: 878,
  },
  {
    id: "2026-27-topps-flagship-premier-league-checklist",
    title: "2026-27 Topps Flagship Premier League checklist added",
    date: "2026-09-12T12:00:00-07:00",
    summary:
      "Added the full 2026-27 Topps Flagship Premier League checklist — 43 subsets, 1,138 cards and 409 published parallels. Pack odds to follow.",
    description: `## 2026-27 Topps Flagship Premier League

The full **2026-27 Topps Flagship Premier League** checklist is live: **43 subsets**, **1,138 cards** and **409 published parallels**. The base set spans **300 cards** (Future Stars 1–20 and Base 21–300), backed by inserts (Beast Mode, Nitro Boost, Chrome Classics, Gold Lion, Black Edge and more), box-format exclusives, and a deep autograph and relic program — Base, Future Stars, Chrome Classics, Dual and 25 Years Champions Anniversary autographs, plus Autograph Relics, Premier Class Autograph Relics and Base Relics.

Parallel ladders are attached where Topps has published them (Sparkle, Mini-Diamond and Rainbow Foils, Refractors, FoilFractors and the Voltage retail exclusives), with print runs and Hobby/Retail exclusivity flagged. **Pack odds are not yet published and will be added when Topps releases them.**`,
    tags: ["checklist"],
    setId: 877,
  },
  {
    id: "sealed-box-offers",
    title: "Live sealed-box prices from eBay on set pages",
    date: "2026-09-11T12:00:00-07:00",
    summary:
      "Set pages now show the best current sealed-box price per box format, pulled live from eBay and refreshed throughout the day.",
    description: `## Sealed boxes on eBay

Each set page now surfaces the **best current price for a sealed box** in every box format (Hobby, Mega, Value, Blaster and more), pulled live from the eBay Browse API and cached, with the three cheapest listings, seller feedback, and thumbnails. Prices refresh throughout the day; the "View on eBay" links are affiliate-tagged, and formats without a live listing fall back to a tagged eBay search.`,
    tags: ["feature", "sets"],
  },
  {
    id: "2026-topps-mls-chrome-soccer-odds",
    title: "2026 Topps Chrome MLS pack odds and parallels added",
    date: "2026-09-11T12:00:00-07:00",
    summary:
      "Attached the official pack odds and 116 parallels to 2026 Topps Chrome Major League Soccer across Hobby, Value and Mania boxes — with box-format exclusives flagged, canonical parallel names, and print runs.",
    description: `## 2026 Topps Chrome MLS — Pack Odds

Pack odds are now live for **2026 Topps Chrome Major League Soccer** across all three box formats — **Hobby, Value and Mania** — covering **116 parallels** over **15 subsets**. Every parallel's pull rate now shows on the set's parallels tables. The parallels now carry **Topps' canonical names** (e.g. Purple Wave Refractor, SuperFractor, Aqua Mini-Diamond Refractor) and their **print runs** from Topps' published list — from unnumbered base refractors down to the 1/1 SuperFractor.

Box-format exclusives are flagged where a parallel is only found in one format: **Value** (Ray Wave, all Mini Diamonds), **Mania** (Mania, the Mania Red/White/Blue autographs, all Sparkles, and every Mania Autographs parallel), and **Hobby** (Prism, the Lavas, the Waves, XI Refractor, and most Summer Clash / Dual / National Pairings autographs).

Three inserts on Topps' odds sheet — **Chrome Anime, Topps x Sesame Street, and MLS Country Patch Autographed Relic Cards** — are not on Topps' published checklist for this set; they'll be added if and when a checklist appears.`,
    tags: ["odds"],
    setId: 867,
  },
  {
    id: "2026-topps-universe-wwe-checklist",
    title: "2026 Topps Universe WWE checklist added",
    date: "2026-09-11T12:00:00-07:00",
    summary:
      "Added the full 2026 Topps Universe WWE checklist — 34 subsets and 904 cards, plus 239 numbered/box-exclusive parallel rows on the base, insert, autograph and autograph-relic subsets. Pack odds to follow.",
    description: `## 2026 Topps Universe WWE

Topps Universe WWE returns for its second release, delivering another bold vision of sports entertainment collecting. This all-encompassing product features WWE legends, current champions, and rising stars brought to life throughout the collection and features a spectrum of vibrant parallels. The relic lineup features **Tag Team Relic Autographs, WWE Authentics, and Ringside Relics**, giving collectors the opportunity to own pieces of Superstar-worn gear and memorable match-used memorabilia.

The checklist runs **34 subsets and 904 cards**, including a **300-card base** built from Base Cards I & II and the **100-card Peak Performance run** (the base "III" set, sorted into Legend / Speed / Power / Agility / Mic / Referee categories). Inserts span To the Nines, Grand Entrances, Lucha Lucha Lucha, Forever Factions, We Are NXT, Hit My Music and more, alongside 14 autograph subsets and 8 relic subsets.

Topps has already published the **parallel lists for 19 subsets**, so this build attaches **239 parallel rows** with print runs (from Purple Glass /399 down to FoilFractor 1/1) and box exclusives — **Galaxy** (Value Blaster), **Lightning** (Mega Box), and **Flare / Rings / RWB Stars** (Hobby) — across the base, insert, autograph and autograph-relic subsets. Each format-exclusive parallel shows its box tag on the parallels table.

**Pack odds are not published yet** — they'll be attached when Topps releases the odds sheet. Sign up on the set page to be notified the moment the odds go live.

Source: [2026 Topps Universe WWE: Which Box Is Best?](https://ripped.topps.com/2026-topps-universe-wwe-which-box-is-best/)`,
    tags: ["checklist"],
    setId: 876,
  },
  {
    id: "2026-bowman-chrome-baseball-checklist",
    title: "2026 Bowman Chrome Baseball checklist added",
    date: "2026-09-09T12:00:00-07:00",
    summary:
      "Added the full 2026 Bowman Chrome Baseball checklist — 37 subsets and 1,276 cards across the merged Hobby and Mega Box lists. Cards flag which product they come from; parallels and pack odds to follow.",
    description: `## 2026 Bowman Chrome Baseball

2026 Bowman Chrome Baseball marks the season's second prospect-focused release, introducing collectors to the international talent pipeline. Built around coveted 1st Bowman cards, the 100-card base set features established MLB stars and emerging rookies, alongside a 100-card Bowman Prospect set. Returning favorites include Bowman GPK, Bowman Spotlights, and Crystallized. New additions such as WBC Flag Variation and Across the Seams bring fresh energy to the lineup. The Bowman Red Rookie Redemption also returns, featuring special short print Red RCs eligible for FanCash rewards tied to career milestones, beginning with MLB Rookie of the Year honors.

Topps published **two distinct checklists — Hobby and Mega Box** — that don't fully overlap, so we merged them into one **37-subset, 1,276-card** list. Cards that appear in only one product carry a small **"Mega Box only"** or **"Hobby only"** tag on the checklist and on each player's page (Breaker boxes share the Hobby checklist).

**Numbered parallels and pack odds are not published yet** — they'll be attached when Topps releases the odds sheet. Sign up on the set page to be notified the moment the odds go live.

Sources: [Topps](https://www.topps.com/pages/bowman-chrome-baseball) · [Box Guide](https://ripped.topps.com/2026-bowman-chrome-baseball-box-guide/) · [Top Prospects](https://ripped.topps.com/collect-top-prospects-cards-2026-bowman-chrome-baseball) · [Big Break Autograph Variation](https://ripped.topps.com/2026-bowman-chrome-big-break-autograph-variation-design/)`,
    tags: ["checklist", "baseball"],
    setId: 875,
  },
  {
    id: "2026-bowman-football-checklist",
    title: "2026 Bowman Football checklist added",
    date: "2026-09-04T12:00:00-07:00",
    summary:
      "Added the full 2026 Bowman Football checklist — 46 subsets and 2,120 cards spanning NFL players, rookies, and a 200-card college prospect set. Parallels and pack odds to follow.",
    description: `## 2026 Bowman Football

Bowman's first football product combines **NFL rookies and veterans with a 200-card Bowman Prospect set** of top collegiate talent — all built around coveted 1st Bowman cards. The checklist runs **46 subsets and 2,120 cards**: two 200-card base runs (paper + Chrome), six autograph classes (base, rookie, and prospect signers plus Carbon Ink, Ivory, and cross-sport/dual/triple autos), and inserts including Spotlights, Crystallized, Etched-In Glass, Anime, GPK, and the debut of the Bowman Red Rookie Redemption.

Boxes **pre-order September 8, 2026** (hobby guarantees 2 autographs; First Day Issue is also offered). **Numbered parallels and pack odds are not published yet** — they'll be attached when Topps releases the odds sheet. Sign up on the set page to be notified the moment the odds go live.`,
    tags: ["checklist", "football"],
    setId: 874,
  },
  {
    id: "set-odds-alerts",
    title: "Get notified when a set's pack odds are published",
    date: "2026-09-02T12:00:00-07:00",
    summary:
      "Set pages without published pack odds now have a “Notify me” form — drop in your email and we’ll send one message the moment Topps releases the odds.",
    description: `## Never miss an odds drop

Some sets go up before Topps publishes pack odds. On those set pages you'll now see a **"Odds not published yet"** box — enter your email and you'll get **one** message the moment the odds are added. No account required, and one email per set.

There's an optional checkbox to also join the weekly Checklist² newsletter, and every alert email includes a one-click unsubscribe link.`,
    tags: ["feature", "sets"],
  },
  {
    id: "chrome-black-hobby-odds",
    title: "2025-26 Topps Chrome Black Basketball pack odds",
    date: "2026-09-02T12:00:00-07:00",
    summary:
      "Attached the official hobby odds sheet for 2025-26 Topps Chrome Black Basketball — 111 sheet lines across two formats (hobby pull rates plus box-topper rates for the autograph subsets) — and set the Instant Packs box configuration at 4 cards per pack.",
    description: `## 2025-26 Topps Chrome Black Basketball — official odds

The full **official Topps hobby odds sheet** is now attached to 2025-26 Topps Chrome Black Basketball. That's **111 sheet lines** resolved to pack odds across two formats:

- **Hobby** pull rates for the base set, Rookie Design Variations, and the Black Lightning / Obscura / Nocturnal / Carbon Flare / Home Court inserts.
- **Box Topper** rates for the encased autograph subsets (Autographs, Rookie Autographs, Carbon Ink, Ivory, Super Futures, Black Fire, Glow Up, Shrouded), tagged **"Box Topper"** on the set page.

Rookie-card pull rates from the sheet are recorded on the base-set parallels. Parallels with no published rate (and the Instant-exclusive Teal/Black Glitter) still show "—".

The **Instant Packs** configuration is now set at **4 cards per pack** (sold direct from Fanatics), with its category guarantees kept in the notes.`,
    tags: ["odds", "box-config"],
    setId: 872,
  },
  {
    id: "newsletter-signup",
    title: "Email updates signup",
    date: "2026-09-01T13:00:00-07:00",
    summary:
      "You can now subscribe for email updates — new sets, odds, and features, occasionally and with no spam. Sign up from the site footer or the top of the Updates page.",
    description: `## Get Checklist² updates by email

There's now a **newsletter signup** in the site footer and at the top of this Updates page. Drop in your email to hear when we add new checklists, publish pack odds, or ship new tools — **occasionally, and never spam**.

It's a single-step opt-in, and you can unsubscribe any time from any email we send.`,
    tags: ["feature"],
  },
  {
    id: "contact-page",
    title: "Contact page",
    date: "2026-09-01T12:00:00-07:00",
    summary:
      "Added a Contact page — a simple form to reach the Checklist² team by email with questions, corrections, feedback, or partnership inquiries.",
    description: `## Get in touch

Checklist² now has a **/contact** page with a straightforward form — name, email, an optional subject, and your message. Submissions are delivered straight to the team by email, and we reply to the address you provide.

You'll find **Contact** in the site footer under Company.`,
    tags: ["feature"],
  },
  {
    id: "2026-topps-chrome-tennis-checklist",
    title: "2026 Topps Chrome Tennis checklist and box configuration",
    date: "2026-08-31T12:00:00-07:00",
    summary:
      "Added 2026 Topps Chrome Tennis — 20 subsets and 683 cards across two 100-card base sets, eight autograph subsets, and ten inserts, with 2 autographs per hobby box. Numbered parallels and pack odds are not yet published.",
    description: `## 2026 Topps Chrome Tennis

The full base checklist for Topps' 2026 Chrome tennis release — **683 cards across 20 subsets**. Two 100-card base sets (**Base Cards** 1–100 and **Base Cards II** 101–200) cover the current tour and tennis legends, followed by eight autograph subsets (Base Autographs I & II, World Number 1 Autographs, Courtscripts Signatures, Clay Court Masters, Dual Autographs, Aces Autographs, Youthquake Signatures) and ten inserts (Aces, Game Set Match, Solus, Helix, World No 1s, Destiny, Youthquake, Captured, Sapphire Infinite, Hidden Gems).

The **hobby** configuration guarantees **2 autographs per box**; cards per pack, packs per box, and boxes per case are **TBA**. **Numbered parallels and pack odds are not yet published** — they'll be attached when Topps releases the odds sheet.

Pre-order September 1, 2026.`,
    tags: ["checklist", "box-config"],
    setId: 873,
  },
  {
    id: "253-searches-redesign",
    title: "Searches page redesign: one combined ranking of views and searches",
    date: "2026-08-30T12:00:00-07:00",
    summary:
      "The Searches page now merges the most-viewed and most-searched athletes into a single ranking with a top-3 podium, an attention bar, and sortable Views/Searches columns — plus a Side-by-side view that keeps the two metrics apart.",
    description: `## Searches, redesigned

The Searches page pulls the two things collectors do — **viewing athlete pages** and **searching for names** — into one place. Instead of two separate stacked lists, there's now a single **combined ranking**: every athlete on one row with both their view count and search count, a compact **attention bar**, and headers that let you **sort by Views or Searches** on the spot.

A **Top 3 podium** highlights the period's standouts (ranked by combined attention — a search counts a little heavier than a view), and a **Side-by-side** toggle brings back the separate "Most viewed" and "Most searched" columns when you'd rather scan them apart. Time-range (24h → all time) and category filters work as before, and every row still links straight to that athlete's page.

This is a visual and interaction refresh — the underlying view/search data is unchanged.`,
    tags: ["feature"],
  },
  {
    id: "252-brand-refresh",
    title: "Refreshed branding: Carter One display type and unified palette",
    date: "2026-08-28T12:00:00-07:00",
    summary:
      "A brand pass across the site — the Checklist² wordmark and page headings now render in Carter One, and colors are unified to the Ink / Paper / Card Red palette from the brand guidelines.",
    description: `## Refreshed branding

The site now follows the Checklist² brand guidelines. The **wordmark and page-level headings** — set names, athlete names, and page titles — render in **Carter One**, the display face, while body copy and every checklist table stay in Inter for readability.

Colors are unified to the guideline palette — **Ink**, **Paper**, and **Card Red** — replacing the scattered hardcoded values. Card Red now marks the **active tab** on set and athlete pages and the **Find on eBay** links; the short-print red in parallel tables is unchanged. No layouts or checklists were affected — this is purely a type and color pass.

As a follow-up, the wordmark's **²** is now a Card-Red superscript card, page titles share one standard (Carter One, weight 400), and the index pages all render at a single consistent width. The whole site now runs on one theme — a warm-paper page, near-white header, and true-white panels — with unified buttons, filter controls, cards, and tables built from a single set of surface, border, and accent tokens. Manufacturer badges now share the palette instead of per-brand colors, and the Break Sheet action uses the theme's red primary button.`,
    tags: ["announcement"],
  },
  {
    id: "251-chrome-black-basketball-2526",
    title: "2025-26 Topps Chrome Black Basketball checklist, parallels, and box configuration",
    date: "2026-08-28T09:00:00-07:00",
    summary:
      "Added 2025-26 Topps Chrome Black Basketball — 15 subsets, 556 cards, and 88 parallels. Hobby pack odds are not yet published; the digital Instant Packs format ships with published per-pack category rates.",
    description: `## 2025-26 Topps Chrome Black Basketball

The full checklist for this dark-design Chrome release — **556 cards across 15 subsets**. The **150-card base set** prints veterans and 55 rookies (1-100 with five embedded rookies, 101-150 the rookie run), followed by autograph subsets (Autograph Cards, Rookie Autographs, Carbon Ink, Ivory Autographs, Super Futures, Black Fire, Shrouded Signatures, Glow Up Signatures), **Rookie Design Variations**, and the Black Lightning / Obscura / Nocturnal / Home Court / Carbon Flare inserts.

The **88-row parallel ladder** carries published print runs (Refractor /299 down to Superfractor 1/1, plus Home Court's **Black 1/1**); two parallels — **Teal Glitter /64** and **Black Glitter /11** — are **Instant Rips exclusives**.

**Hobby pack odds are not yet published** — they'll be attached when Topps releases the odds sheet. The set also lists a digital **Instant Packs** format (buyers can have cards shipped); its published per-pack category rates (Base 2.93, Parallels 0.33, Instant Parallels 0.36, Autographs 0.31, Case Hits 0.07) are recorded in the box configuration.`,
    tags: ["checklist", "box-config"],
    setId: 872,
  },
  {
    id: "250-chrome-samurai-japan-2026",
    title: "2026 Topps Chrome Samurai Japan Baseball checklist, parallels, odds, and box configuration",
    date: "2026-08-27T09:00:00-07:00",
    summary:
      "Added 2026 Topps Chrome Samurai Japan Baseball — 8 subsets, 124 cards, and 23 parallels with pack odds and box configuration. Three inserts have no published odds, and the base set carries two designs of the same 37-player lineup.",
    description: `## 2026 Topps Chrome Samurai Japan Baseball

A Chrome release built around Japan's national team — **124 cards across 8 subsets** featuring 37 subjects from Sadaharu Oh and Ichiro to Shohei Ohtani, Yoshinobu Yamamoto, and Roki Sasaki, every card carrying the **Samurai Japan** team.

The **base set** prints the same 37-player lineup **twice** (cards 1–37 and 38–74), followed by six **Short Prints**. Parallels run the full **23-row** Chrome ladder — Unnumbered (1:4), Green /99, Purple /75, Dark Gold /50, Orange /25, Black /10, Red /5, and Gold 1/1 — plus a **Base Card Autograph** parallel that exists only in its five numbered versions, and dual-subject **Generational Greats**. Pack odds and the Hobby box configuration (7 cards/pack, 4 packs/box, 10 boxes/case; 2 numbered parallels + 1 insert per box) are attached.

Three inserts — **Generational Greats**, **Neon Nights**, and **Samurai Spirit** — are on the checklist but **not on the odds sheet**, so they carry no published pull odds.`,
    tags: ["checklist", "odds", "box-config"],
    setId: 871,
  },
  {
    id: "249-athlete-checklist-layout-ebay",
    title: "Athlete pages now match the checklist layout, plus Find on eBay links",
    date: "2026-08-26T20:09:26-07:00",
    summary:
      "Athlete pages now use the same grouped subset tables as set pages, every parallel row has a Find on eBay link, and the old Per-box column is retired.",
    description: `## Athlete pages: shared checklist tables + Find on eBay

The **Card Types**, **Base Parallels**, **Inserts**, and **Autographs** tabs on athlete pages now render with the same grouped subset tables and styling as the set page — one card per subset with the parallel / numbered / pack-odds columns, in set-page order and scoped to the player. The old **Per-box** column has been retired.

Every parallel row (and the base card) now carries a **Find on eBay** link that searches for that exact card. These are **affiliate links** — see the [Affiliate Disclosure](/affiliate-disclosure) for details.`,
    tags: ["feature"],
  },
  {
    id: "248-flagship-football-2026-official-odds",
    title: "2026 Topps Flagship Football: official Topps pack odds",
    date: "2026-08-26T10:08:42-07:00",
    summary:
      "Pack odds replaced with the official Topps odds sheet across 19 formats, with per-subset odds for Base, Future Stars, Team Cards, League Leaders, Combo Cards, and Rookies; 62 new parallels; and 9 new box formats (Silver Packs, Bulk Packs, Kids Mega, Club/Sam's, Oversized, Slip Sheets).",
    description: `## 2026 Topps Flagship Football — official Topps odds

Pack odds now come straight from the **official Topps odds sheet** — the authoritative source — replacing the earlier secondary-source odds. The sheet covers **19 formats**, with the base checklist split the way Topps prints it: separate per-subset odds for **Base Cards**, **Future Stars**, **Team Cards**, **League Leaders**, **Combo Cards**, and **Rookies**.

This pass also added **62 new parallels** the official sheet publishes odds for and **9 new box formats** — Hobby/Jumbo **Silver Packs**, **Bulk Packs**, **Kids Mega**, **Club Exclusive** and **Sam's Club** boxes, their **Oversized** variants, and **GC White Slip Sheets**.

Seven base foil tiers (Yellow / Purple / Blue Holo Foil, Yellow / Purple / Blue Rainbow Foil, and Green Diamante Foil) are **listed on the sheet with no published odds** and show a dash rather than a made-up number.`,
    tags: ["odds", "checklist"],
    setId: 870,
  },
  {
    id: "247-pack-odds-all-formats-autograph-counts",
    title: "Pack odds display: all formats, correct autograph counts",
    date: "2026-08-25T21:19:45-07:00",
    summary:
      "Set pages now show odds for parallels published only in retail or exclusive formats — with the format tagged — and autograph counts now use one definition across athlete pages, leaderboards, and set pages. Athlete Numbered and 1/1 stats are fixed for Flagship.",
    description: `## Pack odds display + autograph counts

The set page's **Pack Odds** column now resolves a parallel's odds across every box format instead of a single one, so parallels published only in **retail or exclusive** formats (Jumbo, Value, London Mega, Silver Packs, Club boxes, and more) show their odds — with a small **format tag** noting where they come from.

**Autograph counts** now use a single definition — the autograph flag — across **athlete pages, leaderboards, and set pages**, so a player's autograph total matches everywhere and relic-only subsets are no longer miscounted as autographs. Athlete-page **Numbered** and **1/1** stats were also recomputed and corrected for Flagship Football.`,
    tags: ["feature", "odds"],
  },
  {
    id: "246-flagship-football-2026-parallels-odds-box",
    title: "2026 Topps Flagship Football: parallels, pack odds, and box configuration",
    date: "2026-08-25T15:45:59-07:00",
    summary:
      "725 parallels with print runs, pack odds across Hobby, Jumbo, Value, Mega, Hanger, Fat Pack, Fanatics, London, and Walmart, plus box configs (cards per pack, packs per box, boxes per case, hits per box).",
    description: `## 2026 Topps Flagship Football — parallels, odds & box config

Attached the full **parallel structure — 725 rows** with published print runs, and pack odds across **Hobby, Jumbo, Value, Mega, Hanger, Fat Pack, Fanatics, London Mega, and Walmart Mega**.

A follow-up pass added the **box configurations** (cards per pack, packs per box, boxes per case, and guaranteed hits per box) for each format, lighting up the box breakdown and Break Hit Calculator on the set page.`,
    tags: ["checklist", "odds", "box-config"],
    setId: 870,
  },
  {
    id: "245-flagship-football-2026-checklist",
    title: "2026 Topps Flagship Football Added",
    date: "2026-08-24T13:07:41-07:00",
    summary:
      "Added 2026 Topps Flagship Football — the full checklist across 87 subsets and 4,042 cards. Parallels and pack odds to follow.",
    description: `## 2026 Topps Flagship Football

Phase 1 loads the complete base and insert checklist — **4,042 cards across 87 subsets** — covering the split base structure (Base Cards, Future Stars, Team Cards, League Leaders, Combo Cards, Rookies), the variation and Golden Mirror Image lines, the 1991 Topps Football and Chrome throwbacks, inserts, and the autograph and relic subsets. Parallels, print runs, and pack odds follow in later passes.`,
    tags: ["checklist"],
    setId: 870,
  },
  {
    id: "244-mint-marvel-2026-box-config",
    title: "2026 Topps Mint Marvel: Hobby Box Configuration",
    date: "2026-08-18T00:00:00Z",
    summary:
      "Added the published Hobby box configuration for 2026 Topps Mint Marvel — 10 cards per pack, 1 pack per box, 10 boxes per case.",
    description: `## 2026 Topps Mint Marvel — Hobby box configuration

Attached the published **Hobby** box configuration: **10 cards per pack**, **1 pack per box**, **10 boxes per case**. The set page now shows the box breakdown. Pack odds remain unpublished and follow when the odds sheet releases.`,
    tags: ["box-config"],
    setId: 869,
  },
  {
    id: "243-mint-marvel-2026",
    title: "2026 Topps Mint Marvel Added",
    date: "2026-08-17T00:00:00Z",
    summary:
      "Added 2026 Topps Mint Marvel — 480 cards across 16 subsets with published print runs and exclusivities (Bronze/Silver/Gold/Platinum tiers, Chrome variations, Cerebro, Mass Symbiote Takeover, autographs, cut signatures, comic-cut relics, and 1/1 sketches). Pack odds to follow.",
    description: `## 2026 Topps Mint Marvel

A premium Marvel Comics release on thick foil stock with a four-tier base structure (Bronze, Silver, Gold, Platinum /99) plus encased **Chrome variations** serialed /100, /75, /50, /25. Highlights include the 55-card **Cerebro** insert, the 30-card **Mass Symbiote Takeover** insert, **Chrome Autographs** of comic creators and Marvel Studios actors, a **Stan Lee cut signature**, **Spider-Man Comic Cut** relics, and 1/1 **Sketch Cards**.

Phase 1 loads the full structure, **480 cards across 16 subsets**, and **72 published parallel rows** with print runs and box/SDCC exclusivities. Pack odds follow when the odds sheet publishes.`,
    tags: ["checklist"],
    setId: 869,
  },
  {
    id: "242-break-sheet-builder-article",
    title: "New Article: Stop Building Break Sheets by Hand",
    date: "2026-08-15T00:00:00Z",
    summary:
      "Published article: Stop Building Break Sheets by Hand, a guide to the Whatnot Break Sheet Builder.",
    description: `## Stop Building Break Sheets by Hand

A new guide to the free **Break Sheet Builder** for Whatnot breakers: auto-loaded spots from real checklist data, hit-annotated titles, a live cost/profit readout, and a CSV built for Whatnot's bulk importer.`,
    tags: ["announcement"],
  },
  {
    id: "241-signature-class-fb-parallels-odds",
    title: "2025 Topps Signature Class Football: Parallels & Pack Odds",
    date: "2026-08-14T00:00:00Z",
    summary:
      "2025 Topps Signature Class Football: full parallel structure with published print runs and exclusivities, plus pack odds across Hobby, Jumbo, Value, Mega, and Target Mega.",
    description: `## 2025 Topps Signature Class Football — parallels + odds

Attached the complete **parallel structure** (240 rows) with each parallel's **published print run** and, where the source labels one, its **retail exclusivity** (Value / Mega / Retail box exclusives). Merged the official Topps odds sheet in the same pass: **pack odds across Hobby, Jumbo, Value, Mega, and Target Mega** (274 keys).

The set page now shows the numbered ladders, exclusivity-labeled parallels, and per-format pull odds; the Break Hit Calculator is live for this set.`,
    tags: ["odds"],
    setId: 850,
  },
  {
    id: "240-definitive-basketball-2526",
    title: "2025-26 Topps Definitive Basketball Added",
    date: "2026-08-14T00:00:00Z",
    summary:
      "Added 2025-26 Topps Definitive Basketball — 978 cards across 27 all-hit subsets (no base set), including the platform's first triple-autograph cards; parallels and pack odds to follow at publication.",
    description: `## 2025-26 Topps Definitive Basketball

A premium all-hits product — **978 cards across 27 subsets**, every one an autograph and/or relic (no base set). Highlights include the platform's **first triple-autograph cards** (Triple Rookie Autographs and Triple Autographs), on-card Framed and Definitive autograph lines, and the Definitive Nameplate patch collections.

Phase 1 loads the full structure and checklists (visible now in the no-odds state); **parallels and pack odds follow at publication**. Pre-order opens August 18, 2026.`,
    tags: ["checklist"],
    setId: 868,
  },
  {
    id: "239-set-page-type-tabs",
    title: "Set Pages Restructured: Card-Type Tabs & Always-On Checklists",
    date: "2026-08-14T00:00:00Z",
    summary:
      "Set pages restructured: card-type tabs (Base/Insert/Relic/Autograph/Booklets) with full checklists visible before odds publish, type chips, sticky tab navigation, and a cleaner odds table.",
    description: `## Set page redesign

Set pages now organize cards into **type tabs** — Base Cards, Insert Cards, Relic Cards, Autograph Cards, and Booklets — with membership driven by the explicit subset flags. Empty tabs are hidden per set.

- **Always-on checklists:** every tab lists its subsets' full card checklists (code, player, team, RC badge) regardless of whether pack odds have published. The parallels table adapts — checklist only, checklist + Numbered, or checklist + Numbered + Pack Odds.
- **Type chips** on subset headers (RELIC / BOOKLET / AUTO) surface cross-type membership.
- **Sticky tab navigation** on scroll, with a horizontally scrollable bar on mobile.
- Box configuration now lives entirely in the Overview tab; the old odds-only tabs and the "Per Box" column are gone, and Numbered / Pack Odds share one unified text color.`,
    tags: ["feature"],
  },
  {
    id: "238-subset-type-flags",
    title: "Subset Type Flags (Base / Relic / Booklet) Across All Sets",
    date: "2026-08-14T00:00:00Z",
    summary:
      "Added explicit subset type flags (base/relic/booklet) across all sets, powering the new set-page type tabs.",
    description: `## Explicit subset type flags

Added three independent \`insert_sets\` columns — \`is_base\`, \`is_relic\`, \`is_booklet\` — extending the \`is_autograph\` philosophy so the new set-page type tabs (Base / Insert / Relic / Autograph / Booklets) draw from explicit data rather than name-guessing.

Backfilled every subset across all sets: **158 base**, **199 relic**, **17 booklet**, with **110 autograph+relic overlaps** (the flags are independent — the UI's placement matrix handles promotion). \`is_autograph\` was left untouched.`,
    tags: ["feature"],
  },
  {
    id: "237-mls-chrome-2026-added",
    title: "2026 Topps Chrome Major League Soccer Added",
    date: "2026-08-13T00:00:00Z",
    summary:
      "Added 2026 Topps Chrome Major League Soccer — 543 cards across 18 subsets including Chrome Dual Autographs and National Pairings Dual Autographs (first MLS set on the platform); parallels and pack odds to follow at release.",
    description: `## 2026 Topps Chrome Major League Soccer

The first MLS set on the platform: **543 cards across 18 subsets**.

- 200-card base set, new **Rhythm of the Game** and **Patriotic Passion** inserts, returning **Helix**, **Wonderkids**, and **Pearlers**.
- First Chrome MLS cards for Antoine Griezmann and Robert Lewandowski; **MLS Renaissance Autographs** from Lionel Messi and David Beckham; **MLS Debut Patch Autographs**.
- **Chrome Dual Autographs** and **National Pairings Dual Autographs** modeled as single cards with linked co-signers.
- Parallels and pack odds to follow at release.`,
    tags: ["checklist"],
    setId: 867,
  },
  {
    id: "236-tier-one-baseball-2026-parallels-odds",
    title: "2026 Topps Tier One Baseball: Parallel Ladders + Pack Odds",
    date: "2026-08-13T00:00:00Z",
    summary:
      "2026 Topps Tier One Baseball: seeded the autograph and relic parallel ladders (93 parallels, print runs pending publication) and attached the full Hobby pack-odds sheet (205 keys).",
    description: `## 2026 Topps Tier One Baseball — Parallels + Odds

The June seed omitted the autograph and relic parallel ladders. Reconciled against the official Topps odds sheet:

- **Seeded 93 parallel rows** across 27 autograph and relic subsets — the Blue / Green / Red / Holo Silver / Holo Platinum Blue color ladders plus the Patch / Button / Laundry Tag / Dual / Triple / Die-Cut program tiers. Print runs are NULL pending publication.
- **Attached 205 Hobby pack-odds keys** across the base tiers and every autograph and relic program. Single-format (Hobby) product.`,
    tags: ["checklist", "odds"],
    setId: 856,
  },
  {
    id: "235-chrome-updates-basketball-2526-print-runs",
    title: "2025-26 Topps Chrome Updates Basketball: Parallel Print Runs",
    date: "2026-08-13T00:00:00Z",
    summary:
      "2025-26 Topps Chrome Updates Basketball: backfilled 255 parallel print runs reconciled against the published parallels source — standard Chrome ladders across inserts and autographs, the non-standard Rookie Autographs Lava Lamp ladder (/299–/8), Base RayWave colors, and Image Variation Speckles; insert Geometric refractors remain unnumbered as published.",
    description: `## 2025-26 Topps Chrome Updates Basketball — Print Runs

Backfilled **255 parallel print runs** reconciled against the published parallels source.

- Standard Chrome color ladders (/199 → 1/1) across the insert and autograph subsets, plus their colored Geometric tiers.
- The **Rookie Autographs Lava Lamp** ladder is intentionally non-standard as published: /299, /175, /125, /85, /35, /15, /8.
- Base RayWave colors and Base Cards Image Variation Speckles.
- The bare insert "Refractors Geometric" tiers remain **unnumbered** as published; Base Cards' own Geometric /99 is unchanged.

Set-wide: **292** numbered parallels, **67** unnumbered. Pack odds were not touched.`,
    tags: ["checklist"],
    setId: 866,
  },
  {
    id: "234-chrome-updates-basketball-2526-links-gallery",
    title: "2025-26 Topps Chrome Updates Basketball: Links + Gallery Formats",
    date: "2026-08-10T00:00:00Z",
    summary:
      "2025-26 Topps Chrome Updates Basketball: swapped topps_url to the permanent product page and added three Topps RIPPED article links. Galleries now support .jpg, .png, and .webp site-wide.",
    description: `## Links + gallery formats

- **2025-26 Topps Chrome Updates Basketball** now links to the permanent Topps product page and carries three **Topps RIPPED** article backlinks (product history, Alter Egos design, and a checklist spotlight) rendered under the "About This Set" backlink.
- **Galleries** support \`.jpg\`, \`.png\`, and \`.webp\` site-wide, with extension-agnostic numeric sort. When the same image number exists in multiple formats, the more efficient encoding wins (webp > png > jpg).`,
    tags: ["feature"],
    setId: 866,
  },
  {
    id: "233-break-hit-calculator-odds-key-fixes",
    title: "Break Hit Calculator: Odds-Key Resolution & Auto-Stat Fixes",
    date: "2026-08-10T00:00:00Z",
    summary:
      "Break Hit Calculator now resolves '{subset} Base' and plural Refractors odds keys (fixes Chrome Updates Basketball and all similarly-keyed sets), auto pool uses the autograph flag (528 vs 443 on Chrome Updates BK), unified Auto Parallels definition across set and athlete pages, pluralization fix.",
    description: `## Break Hit Calculator fixes

- **Odds-key resolution:** the calculator now recognizes \`"{subset} Base"\` base-tier keys and plural \`"Refractors"\`, and no longer collapses a \`"Base Cards"\` base subset down to bare \`"Base"\`. This repairs the player-page calculator on 2025-26 Topps Chrome Updates Basketball (and the ~10 other sets using the \`"{subset} Base"\` convention), where every row previously showed the same auto-guarantee number.
- **Auto pool:** the guaranteed-slot denominator now uses the \`is_autograph\` flag instead of a subset-name keyword match, so it includes flagged auto subsets like Havoc Marks and excludes "(Non-Autograph)" subsets (528 vs 443 on Chrome Updates BK). The player-side numerator uses the same flag.
- **Auto Parallels:** the athlete page now counts all parallels on autograph subsets (matching the set page) rather than only serialized ones.
- **Pluralization:** "~1 in 6.6 boxs" → "boxes".`,
    tags: ["feature"],
  },
  {
    id: "232-chrome-updates-basketball-2526-boxes-per-case",
    title: "2025-26 Topps Chrome Updates Basketball Boxes-Per-Case Added",
    date: "2026-08-07T00:00:00Z",
    summary:
      "2025-26 Topps Chrome Updates Basketball: added boxes-per-case to the box configuration (Hobby 12, Jumbo 8, Value 40, Mega 20, Delight 6).",
    description: `## 2025-26 Topps Chrome Updates Basketball — Boxes Per Case

Added boxes-per-case to the box configuration for five formats: **Hobby 12, Jumbo 8, Value 40, Mega 20, Delight 6**. Sapphire carries no boxes-per-case value (unpublished). Cards-per-pack, packs-per-box, autos-per-box, and format notes are unchanged.`,
    tags: ["box-config"],
    setId: 866,
  },
  {
    id: "231-chrome-updates-basketball-2526-odds",
    title: "2025-26 Topps Chrome Updates Basketball Pack Odds Attached",
    date: "2026-08-06T00:00:00Z",
    summary:
      "Attached pack odds to 2025-26 Topps Chrome Updates Basketball — 389 odds keys across six formats (Hobby/Jumbo/Delight/Sapphire/Value/Mega) plus 154 derived parallel exclusivities.",
    description: `## 2025-26 Topps Chrome Updates Basketball — Pack Odds

Phase 2 attaches the full pack-odds table to the set seeded in Phase 1.

- **389 odds keys** spanning six box formats: Hobby, Jumbo, Delight, Sapphire, Value, and Mega.
- Format-exclusive ladders now carry odds only where they're pulled — Sapphire, Basketball, RayWave, and Geometric parallels each live in a single format.
- **154 parallel exclusivities** derived from single-format odds availability (Delight 98, Sapphire 32, Mega 11, Value 10, Hobby 2, Jumbo 1).
- Pack odds render through the shared odds utility and the break-hit calculator.`,
    tags: ["odds"],
    setId: 866,
  },
  {
    id: "230-chrome-updates-basketball-2526-added",
    title: "2025-26 Topps Chrome Updates Basketball Added",
    date: "2026-08-06T00:00:00Z",
    summary:
      "Added 2025-26 Topps Chrome Updates Basketball — 1,299 cards across 33 subsets (including the debut-year NBA Debut Patch Autographs), 359 parallels, six-format box configuration (Hobby/Jumbo/Delight/Value/Mega/Sapphire). Pack odds to follow.",
    description: `## 2025-26 Topps Chrome Updates Basketball

**1,299 cards across 33 subsets**, plus **359 parallels** and a six-format box configuration.

- Base set of 200 (legends and a 50-card rookie run), with Refractor, Sapphire, Basketball, RayWave, Geometric, and Wave parallel ladders.
- Insert lineup includes Clutch City, New Editions, Stratospheric Stars, Moment in Time, Fanatical, Glass Canvas, Paradox, and the debut-year **NBA Debut Patch Autographs**.
- Autograph subsets: Topps Chrome, Rookie Autographs Lava Lamp, Havoc Marks, 1980-81 Topps Basketball, Future Stars, Chromographs, and NBA Debut Patch Autographs.
- **Box configuration** across six formats — Hobby, Jumbo, Delight, Value, Mega, and Sapphire (config not yet published).
- Pack odds to follow in Phase 2.`,
    tags: ["checklist", "box-config"],
    setId: 866,
  },
  {
    id: "229-marvel-comics-sapphire-2026-added",
    title: "2026 Topps Chrome Marvel Comics Sapphire Edition Added",
    date: "2026-08-05T00:00:00Z",
    summary:
      "Added 2026 Topps Chrome Marvel Comics Sapphire Edition — 242 cards, 8 subsets, base Sapphire parallels; 17 character debuts.",
    description: `## 2026 Topps Chrome Marvel Comics Sapphire Edition

The Sapphire edition of the Marvel Comics set: **242 cards across 8 subsets**.

- **Characters I & II** (100 each) carry the Sapphire base ladder — Green /99 down to a 1/1 Padparadscha.
- **Marvel Facsimile Autographs** span single, dual, triple, and quad signature cards (multi-character autos modeled as one card with linked co-signers).
- **Hidden Gems** and **Infinite** round out the inserts.
- **17 character debuts** (e.g. Dark Gwenpool, Infernal Hulk, Arachnix) are flagged as first appearances and now render a **"Debut"** badge.`,
    tags: ["checklist"],
    setId: 865,
  },
  {
    id: "228-debut-badge-entertainment",
    title: "First-Appearance Badge Reads \"Debut\" for Entertainment Sets",
    date: "2026-08-04T00:00:00Z",
    summary:
      "InsertSetRow first-appearance badge renders 'Debut' for Entertainment/non-athlete sets; 'Rookie' unchanged everywhere else. RC badges unchanged.",
    description: `## "Debut" instead of "Rookie" for characters

On entertainment sets, the first-appearance flag (\`is_rookie\`) marks a character's debut rather than a rookie season, so "Dark Gwenpool — Rookie" read wrong.

- The **InsertSetRow** first-appearance badge now reads **"Debut"** on Entertainment sets and **"Rookie"** everywhere else. This retroactively corrects Marvel Comics, Disney, and the Sapphire set.
- Label-only change — the underlying flag, its value, and which cards show a badge are all unchanged. The compact **"RC"** badges elsewhere are untouched.
- Guarded so sports and mixed sets can never be affected: the label only flips for the Entertainment category.`,
    tags: ["feature"],
  },
  {
    id: "227-resurgence-football-2025-odds",
    title: "2025 Topps Resurgence Football: Odds, Parallels & Box Config",
    date: "2026-07-31T00:00:00Z",
    summary:
      "Attached 249 parallels with four-format pack odds (Hobby/Delight/Value/Mega) + box config to 2025 Topps Resurgence Football; fixed one autograph flag.",
    description: `## Resurgence Football — odds, parallels & box config

The bare checklist is now fully configured: **249 parallels across 19 subsets** with **four-format pack odds** (Hobby, Delight, Value, Mega).

- **Base and Rookies** carry the full Surge → Power Surge ladder plus format-exclusive chase parallels — High Voltage (Hobby), Spark (Mega), Shock (Value), and the Delight-exclusive Static parallels.
- **212 numbered parallels** down to 1/1 Superfractors; base-tier rows feed the Break Hit Calculator.
- **Box configuration** added for all four products, with the Hobby autograph + rookie-relic-autograph guarantees.
- Corrected **Radial Rookie Relics** to an autograph subset (relic-auto).`,
    tags: ["odds", "box-config"],
    setId: 859,
  },
  {
    id: "226-stadium-club-ufc-2026-added",
    title: "2026 Topps Stadium Club UFC Added",
    date: "2026-08-14T00:00:00Z",
    summary:
      "Added 2026 Topps Stadium Club UFC — 888 cards across 19 subsets, 123 parallels, three-format box config; pack odds pending.",
    description: `## 2026 Topps Stadium Club UFC

Stadium Club comes to UFC: **888 cards across 19 subsets**.

- **Base & Chrome base** (100 cards each, ×2 series) plus inserts — Beam Team, Fight Motion, Concentration, The Aftermath, Main Stage, and the die-cut **Triumvirates** / **Triumvirates Nickname** (three aligning cards per fighter).
- **Eight autograph subsets**, including on-card Base and Chrome autograph variations and **Dual Autographs** (modeled as one card with a linked co-signer).
- **123 parallels** attached with as-printed names and product exclusivity (Hobby / Mega / Value / Retail); serials range from Green /299 down to 1/1 Superfractors and Printing Plates.
- **Three-format box configuration** (Hobby, Mega, Value). Pack odds are not published yet and will follow.`,
    tags: ["checklist", "box-config"],
    setId: 864,
  },
  {
    id: "225-chrome-baseball-2026-pack-odds",
    title: "2026 Topps Chrome Baseball: Pack Odds Added",
    date: "2026-07-28T00:00:00Z",
    summary:
      "Attached four-format pack odds (Hobby/Jumbo/Value/Mega) to 2026 Topps Chrome Baseball; Breaker Delight + Fanatics formats excluded.",
    description: `## Chrome Baseball pack odds

Pack odds are now live for 2026 Topps Chrome Baseball across **four formats — Hobby, Jumbo, Value, and Mega**. Breaker Delight and Fanatics columns from the source sheet were dropped.

- **314 odds rows** attached across 50 subsets, with format exclusivity preserved (a parallel unavailable in a format simply has no odds there — never backfilled).
- **24 new parallels** created where the odds sheet was richer than the checklist, plus base-tier rows so base-card odds feed the Break Hit Calculator.
- Format-exclusives land where expected: X-Fractor (Mega), Wave (Jumbo), Baseball Seams / Raywave / Red-White-Blue (Value).
- Odds-less by design: Chrome Autographs and Cooperstown Calls Class of 2026 (unpublished), and the Fanatics-exclusive Fanatical + Fanatics Authentics Redemption subsets.`,
    tags: ["odds"],
    setId: 863,
  },
  {
    id: "224-chrome-baseball-2026-parallel-names",
    title: "2026 Topps Chrome Baseball: Parallel Names Corrected to Full",
    date: "2026-07-28T00:00:00Z",
    summary:
      "Corrected 863 parallel names bare→full (Green→Green Refractor, etc.) to match source/860 convention; 206 rows renamed.",
    description: `## Chrome Baseball: as-printed parallel names

The parallels for 2026 Topps Chrome Baseball were seeded with **bare color names** (Green, Gold Wave, Aqua Raywave…). They now carry their **full as-printed names** (Green Refractor, Gold Wave Refractor, Aqua Raywave Refractor…), matching the source document and the set-wide Chrome convention.

- **206 rows renamed** via exact match, subset-scoped with a collision guard; the 7 X-Fractor rows and all already-full names were left untouched.
- Rename-only — print runs, format exclusivity, and card links are unchanged.
- This aligns the rows with the pack-odds sheet so odds map directly by name.`,
    tags: ["checklist"],
    setId: 863,
  },
  {
    id: "223-chrome-baseball-2026-added",
    title: "2026 Topps Chrome Baseball Added",
    date: "2026-07-22T00:00:00Z",
    summary:
      "Added 2026 Topps Chrome Baseball — 1,601 cards across 54 subsets, 260 parallels with format exclusivity, four-format box configuration.",
    description: `## 2026 Topps Chrome Baseball

The flagship Chrome release is live: **1,601 cards across 54 subsets**.

- **Base Set (300)** with the full refractor ladder plus format-exclusive Wave (Jumbo), X-Fractor (Mega), and Raywave / Baseball Seams / Red-White-Blue (Value) parallels.
- **20 autograph subsets** — Rookie & Retail Rookie Autographs, Chrome Legend Autographs, 75th Diamond Autographs, Ink Strokes, Chromographs, and more — flagged explicitly per the source.
- **Co-player cards** (Past To Present, Dual Autographs, Gold Logoman duals) modeled as one card with linked co-subjects; multi-team players carried per-card.
- **260 numbered/unnumbered parallels** attached with product exclusivity (Hobby / Jumbo / Mega / Value / Retail); Breaker-exclusive Geometric parallels are held for a later Breaker box.
- **Four-format box configuration** (Hobby, Jumbo, Mega, Value) with per-box autograph guarantees.`,
    tags: ["checklist", "box-config"],
    setId: 863,
  },
  {
    id: "222-mlb-x-kaws-2026-odds-parallels",
    title: "2026 Topps MLB x KAWS: Pack Odds, Parallels & Box Config",
    date: "2026-07-20T00:00:00Z",
    summary:
      "2026 Topps MLB x KAWS: pack odds, 25 serialized parallels, box configuration; auto subsets modeled serialized-only.",
    description: `## MLB x KAWS — odds, parallels & box config

Pack odds, **25 serialized parallels**, and box configuration are now attached.

- **Base Set** carries the full color ladder (Aqua /199 → Foilfractor 1/1) plus an unnumbered parallel; **KAWS Creation** and **KAWS Companion SPs** each add a Foilfractor 1/1.
- **Autographs**, **On-Card Autographs**, and **KAWS Companion SSP Autos** are modeled serialized-only — every auto exists solely as a numbered parallel, so their odds live entirely on the parallel rows.
- **Box:** 4 cards/pack, 3 packs/box. Every pack guarantees 3 base cards + 1 hit slot (parallel, KAWS Creation insert, Companion SP, or an autograph).`,
    tags: ["odds", "box-config", "checklist"],
    setId: 862,
  },
  {
    id: "221-mlb-x-kaws-2026-added",
    title: "2026 Topps MLB x KAWS Added",
    date: "2026-07-18T00:00:00Z",
    summary:
      "Added 2026 Topps MLB x KAWS — 146 cards, 6 subsets, KAWS artist/Companion subjects, Topps backlink; teams NULL per source; odds/box/parallels deferred.",
    description: `## 2026 Topps MLB x KAWS

The artist-collaboration checklist is live: **146 cards across 6 subsets**.

- **Base Set (60)** and **KAWS Creation (25)** feature MLB stars and legends (Ohtani, Judge, Jeter, Griffey, Ichiro…).
- **KAWS Companion (10 SPs)** and the **KAWS Companion SSP Autographs (5)** feature KAWS's Companion character and the artist himself.
- **Autographs (41)** and **On-Card Autographs (5)** round out the signed content.
- Card gallery and a Topps product link are on the set page. Team info isn't in the source (left blank); pack odds, box configuration, and parallels are deferred.`,
    tags: ["checklist"],
    setId: 862,
  },
  {
    id: "220-search-tracking-extended-athlete-surfaces",
    title: "Search Tracking Extended to All Athlete Search Bars",
    date: "2026-07-14T18:00:00Z",
    summary:
      "Search tracking extended to AthletesRail and TeamDetail athlete-search surfaces; team filter intentionally untracked",
    description: `## More complete Most Searched

Selecting an athlete from the search box on **athlete pages** and **team pages** now counts toward Most Searched, matching the set-page and sidebar search bars (all four fire only on a real selection from an active query, never on keystrokes). The "Filter by team" box stays a browse tool and is intentionally not counted as a search.`,
    tags: ["feature"],
  },
  {
    id: "219-sheets-admin-layout-set-names",
    title: "Sheets Admin: Site Layout & Set Display Names",
    date: "2026-07-14T12:00:00Z",
    summary:
      "/sheets: site-standard layout (width, breadcrumbs, title), set display names resolved from slugs",
    description: `## /sheets — site-standard chrome + real set names

The internal saved-sheets admin page now matches the rest of the site (same content width, Home breadcrumb, and page-title styling as Sets/Searches/Checklists), and each saved sheet shows the set's **display name** ("2026 Topps Chrome Marvel Comics") instead of its raw slug, linking through to the set page. Sheets whose set was deleted or renamed fall back to the slug. Still admin-only, secret-gated, and unindexed.`,
    tags: ["feature"],
  },
  {
    id: "218-searches-event-capture-fix",
    title: "Searches Leaderboard: Accurate View & Search Tracking",
    date: "2026-07-14T00:00:00Z",
    summary:
      "/searches fixed: search events fire on selection not keystrokes; view events fire on page mount, covering direct/deep-link loads; historical polluted search events purged",
    description: `## /searches — accurate Most Viewed & Most Searched

Fixed how the two leaderboards are measured:

- **Most Searched** now counts when you actually **pick a result from the search bar** — previously it logged the top few name matches on every keystroke, which flooded the list with things nobody searched (e.g. sequential base cards).
- **Most Viewed** now counts on **page load**, so it captures every visit — direct links, shared URLs, and deep links — not just clicks from a leaderboard.
- A search-then-open journey correctly counts as **one search + one view**.
- The historical, polluted search events were purged, so Most Searched starts from a clean slate and will fill in as people search.`,
    tags: ["feature"],
  },
  {
    id: "217-pristine-pl-parallels-gallery-horizontal-topps-link",
    title: "Pristine PL Parallels, Box Config & Horizontal Card Gallery",
    date: "2026-07-13T00:00:00Z",
    summary:
      "Pristine PL: numbered parallels, tri-pack box config, gallery; gallery supports horizontal cards; About This Set Topps backlink field",
    description: `## 2025-26 Topps Pristine Premier League + Gallery/Template updates

- **Pristine PL** — attached the full **numbered parallel** ladders across every subset (Base through the Pristine autograph/relic lines), added the **tri-pack box configuration** (15 cards/pack, 3 packs/box), and marked Box Configuration and Numbered Parallels coverage complete. Card gallery added.
- **Card gallery now supports horizontal cards** — cards render at a fixed height with their natural width, so landscape cards show wide instead of being squeezed into portrait. Vertical cards are unchanged, there's no layout shift, and the scroll arrows step by the next card's actual width.
- **About This Set** — sets can now carry a Topps product URL, shown as a "View on Topps website" link (Pristine PL and Knockout UFC populated; other sets show nothing).`,
    tags: ["odds", "box-config", "feature"],
    setId: 855,
  },
  {
    id: "216-star-wars-chrome-galaxy-2026-added",
    title: "2026 Topps Star Wars Chrome Galaxy Added",
    date: "2026-07-10T18:00:00Z",
    summary:
      "Added 2026 Star Wars Chrome Galaxy (540 cards, 15 subsets, art-card artist tags, actor-autograph characters, card gallery; odds/box config/parallels deferred).",
    description: `## 2026 Topps Star Wars Chrome Galaxy

The full checklist is live: **540 cards across 15 subsets**.

- **Art cards** (Base + inserts like Duel on Cloud City, Art of Rogue One, Galactic Anthology, Force Energy, and the four-puzzle Original Art Puzzle Cards) list the scene/character as the subject with the illustrator credited on each card.
- **Actor autographs** — Galaxy, Dual, Triple, and Quad Autographs — feature the signer with the character they played, and multi-signer cards link every co-signer.
- **218 Sketch Card Artists** are included.
- **Card gallery** images are on the set page. Pack odds, box configuration, and parallels are deferred to a later pass.`,
    tags: ["checklist"],
    setId: 861,
  },
  {
    id: "215-motif-basketball-2025-26-box-config",
    title: "2025-26 Topps Motif Basketball: Box Configuration Added",
    date: "2026-07-10T00:00:00Z",
    summary:
      "2025-26 Topps Motif Basketball: Hobby box configuration added (8 cards/pack, 1 pack/box, 3 boxes/case, 5 autos guaranteed per box); box configuration coverage complete.",
    description: `## 2025-26 Topps Motif Basketball — Box Configuration

**Hobby** box configuration is now recorded, replacing the TBA placeholder:

- **8** cards per pack
- **1** pack per box
- **3** boxes per case
- **5** autographs guaranteed per box

Box Configuration coverage is now complete for this set. (First Day Issue box configuration remains TBA.)`,
    tags: ["box-config"],
    setId: 851,
  },
  {
    id: "214-finest-baseball-2026-numbered-parallels",
    title: "2026 Topps Finest Baseball: Numbered Parallels Added",
    date: "2026-07-08T01:00:00Z",
    summary:
      "2026 Topps Finest Baseball: attached 221 numbered parallels across 26 subsets (tier-aware base availability; pack odds still deferred).",
    description: `## 2026 Topps Finest Baseball — Numbered Parallels

Attached **221 serial-numbered parallels** across **26 subsets**.

- **Tier-aware base availability** — the four base tiers carry different parallels: Molten Mercury /11 on Common & Uncommon only, Purple Geometric /75 on Common only, and Super Rare limited to Black /10, Red /5, and the Superfractor 1/1.
- Colors run from Yellow /275 down to the 1/1 Superfractor, including Geometric, Mini Diamond, and X-Fractor variants where they exist per subset.
- Unnumbered parallels and **pack odds are still deferred** to a later pass.`,
    tags: ["odds"],
    setId: 852,
  },
  {
    id: "213-break-sheet-builder-row2-redistribution",
    title: "Break Sheet Builder: Row 2 Redistribution",
    date: "2026-07-08T00:30:00Z",
    summary:
      "Break Sheet Builder: Row 2 redistribution, Buyers GA paired with Giveaways",
    description: `## Break Sheet Builder: Row 2 Redistribution

- **Buyers GA** moved next to **Giveaways** (they're both giveaway controls) — it now lives on the details row instead of the top row.
- **Row 2** controls are now spread evenly across the full width, closing the large gap that sat between the Filter group and the rest.
- Closing that move tightens the top row too; Search and Break Description take up the freed space.

Placement and sizing only — every control behaves exactly as before.`,
    tags: ["feature"],
  },
  {
    id: "212-break-sheet-builder-cost-roi-saved-sheets",
    title: "Break Sheet Builder: Cost/ROI & Saved Sheets",
    date: "2026-07-07T23:59:00Z",
    summary:
      "Break Sheet Builder: cost/ROI view; sheets saved on CSV export to production-owned tables; admin /sheets analytics page",
    description: `## Break Sheet Builder: Cost / ROI & Saved Sheets

- **Cost / ROI** — a new **Cost** input (what you paid for the cases/boxes) sits by the Break controls, and the summary now shows **Cost · Total · Profit** (profit turns red when negative, green when positive).
- **Saved on export** — clicking **Download CSV** now also saves the sheet and its per-spot prices (anonymously) so we can build price recommendations later. Saving is fire-and-forget: your download always succeeds even if the save fails.
- **Admin** — a new internal \`/sheets\` page lists saved sheets (date, set, sport, unit/quantity, cost, total, profit) with a per-spot price breakdown. It's gated by an admin secret and not linked anywhere public.

No accounts and no personal data — saved sheets are anonymous.`,
    tags: ["feature"],
  },
  {
    id: "211-break-sheet-builder-category-rules-two-rows",
    title: "Break Sheet Builder: Category Rules & Two-Row Controls",
    date: "2026-07-07T23:30:00Z",
    summary:
      "Break Sheet Builder: category/sub-category derivation rules; top controls consolidated to two full-width rows; tag label sizing",
    description: `## Break Sheet Builder: Category Rules & Two-Row Controls

- **CSV Category** is now always \`Sports Cards\`.
- **CSV Sub Category** derives from the set's sport: Baseball / Football / Soccer → \`{Sport} Breaks\`, and UFC/MMA → \`UFC Breaks\`. Other sports get a provisional \`{Sport} Breaks\`.
- **Controls** are consolidated into two full-width rows — Row 1 (Search · Roster · Break · Description · Listing · Buyers GA · Apply price to all) and Row 2 (Filter · Shipping · Offers · Giveaways · Labels · Tag Labels) — so the toolbar uses the full width with no dead space.
- **Tag Labels** inputs are sized down to comfortably hold a short tag (~10–12 characters).

Layout and derivation only — no behavior changes.`,
    tags: ["feature"],
  },
  {
    id: "210-break-sheet-builder-width-corrections",
    title: "Break Sheet Builder: Width Corrections",
    date: "2026-07-07T21:00:00Z",
    summary:
      "Break Sheet Builder: width corrections — search and description to 20%, tag label inputs restored",
    description: `## Break Sheet Builder: Width Corrections

Follow-up to the top-section reorder, which had over-stretched a few inputs:

- **Search** and **Break Description** are now compact (~20% of the row on desktop) instead of full-width, and still expand to full width when the controls stack on mobile.
- **Tag Labels** (the four rename inputs) are back to roughly their pre-reorder width — a touch narrower — and drop to two columns on very small screens.

Widths only — section order, the consolidated row, and all behavior are unchanged.`,
    tags: ["feature"],
  },
  {
    id: "209-break-sheet-builder-top-section-reorder",
    title: "Break Sheet Builder: Top-Section Reorder",
    date: "2026-07-07T18:00:00Z",
    summary:
      "Break Sheet Builder: top-section reorder — Search first, longer description, Shipping/Offers/Giveaways/Tag Labels consolidated row after bulk price apply",
    description: `## Break Sheet Builder: Top-Section Reorder

Tidied the controls above the spots table for a more natural top-to-bottom flow:

- **Search** now leads the section.
- **Break Description** sits second on its own full-width row with a much roomier input (Auto-generate still one tap away).
- The remaining controls keep their order, ending with **Apply price to all**.
- Immediately below, a single consolidated row groups **Shipping · Offers · Giveaways · Labels · Tag Labels**, which wraps cleanly on narrow screens.

Layout only — auto-generate, default-visible tag labels, bulk price apply, and inline editing all behave exactly as before.`,
    tags: ["feature"],
  },
  {
    id: "208-break-sheet-builder-price-input-fix",
    title: "Break Sheet Builder: Fixed Price Input Doubling",
    date: "2026-07-07T12:00:00Z",
    summary: "Break Sheet Builder: fixed price input doubling on keystroke",
    description: `## Break Sheet Builder: Price Input Fix

Typing the first digit into a spot's price (or any editable cell) no longer doubles it — entering \`1\` now correctly shows \`1\`, not \`11\`.

The grid's "start typing to edit a cell" shortcut seeded the new cell editor with the first character but didn't stop the browser from also inserting that same keystroke into the freshly-focused input, doubling it. The keystroke is now consumed once. Bulk "apply price to all" and decimal/clear entry are unaffected.`,
    tags: ["feature"],
  },
  {
    id: "207-break-sheet-builder-refinements",
    title: "Break Sheet Builder Refinements",
    date: "2026-07-07T00:00:00Z",
    summary:
      "Break Sheet Builder refinements: bulk price apply, description auto-generate + default-visible tags, checklist section replaced by description, table column cleanup/reorder",
    description: `## Break Sheet Builder Refinements

A round of usability fixes for the Break Sheet Builder:

- **Apply price to all** — a new price box in the top controls selects every spot and prices them in one click (shares the same select-all and price-apply code as the bulk bar).
- **Description & tags up front** — the break description and tag labels now show by default instead of hiding behind a toggle. The description sits where the checklist selector used to be.
- **Auto-generate description** — one tap composes a description from your current setup (e.g. \`1 Case! 2026 Topps UFC Freedom 250 — 30 spots · Buy it Now\`), and it stays fully editable afterward.
- **Cleaner table** — removed the redundant player column that was clipping the first data column, so the grid now reads **Category · Sub Category · Title · …** with no overflow.`,
    tags: ["feature"],
  },
  {
    id: "206-break-sheet-builder-page",
    title: "Break Sheet Builder: Dedicated Page",
    date: "2026-07-05T12:00:00Z",
    summary:
      "Break Sheet Builder: dedicated page at /break-sheet-builder replacing modal; shareable configs, GA4 instrumented",
    description: `## Break Sheet Builder Gets Its Own Page

The Break Sheet Builder graduated from a cramped modal into a full-width workspace at **/break-sheet-builder**.

- **Spreadsheet workspace** — every athlete (or team) loads as an editable row with Whatnot's full column set. Edit titles and descriptions, set prices inline, drag-to-fill down a column, bulk-price selected rows, sort, and remove rows before exporting.
- **Everything the modal did, and more** — break description, listing type, Short/Long label format, custom tag labels, giveaways and buyers-giveaway, plus new roster (Athletes/Teams) and category filters, a Cases/Boxes break-format readout, and shipping/offerable controls.
- **Shareable setups** — your whole configuration is encoded compactly in the URL, so a built sheet is a link you can send. Open it pre-selected from any set page's **Break Sheet** button (\`/break-sheet-builder?set={slug}\`).
- **Download CSV** exports a Whatnot-ready bulk-listing file, exactly as before.`,
    tags: ["feature"],
  },
  {
    id: "205-chrome-marvel-comics-base-parallels",
    title: "Marvel Chrome Base-Version Serials Now Feed Stats & Break Calculator",
    date: "2026-07-05T00:00:00Z",
    summary:
      "Marvel Chrome: base-version serials moved from subset_tag to base parallel rows; feeds print-run stats and break calculator",
    description: `## Marvel Chrome: Base-Version Serials Now Count

The serialized base versions of eleven 2026 Topps Chrome Marvel Comics subsets were previously stored as display tags, so their print runs and 1/1s were invisible to the stat totals and the Break Hit Calculator.

- **Base-version serials** for Clawed Chrome Variations (/20), the Marvel Facsimile Autograph family (/50), Topps Patrimony Refractors (/25), and the five 1/1 subsets (The One And Only Superfractors, Stan Lee & Steve Ditko Superfractors, Comic Excerpts – Spider-Man, Artist Originals, Sketch Cards) are now proper numbered parallel rows.
- **Print-run and 1/1 counts** now include these base versions, and the **Break Hit Calculator** now models them with their correct pull odds and format exclusivity.`,
    tags: ["odds"],
    setId: 860,
  },
  {
    id: "204-chrome-marvel-comics-2026-added",
    title: "2026 Topps Chrome Marvel Comics Added",
    date: "2026-07-01T00:00:00Z",
    summary:
      "Added 2026 Topps Chrome Marvel Comics (870 cards, 31 subsets, three-format Hobby/Value/Mega pack odds + 150 parallels with format exclusivity, card gallery).",
    description: `## 2026 Topps Chrome Marvel Comics

The complete checklist is now live: **870 cards across 31 subsets**, with full pack odds and numbered parallels.

- **Base Set (200)** and **Clawed Chrome Variations (200)**, plus themed subsets including Fanfare, Marvel Icons, Meanwhile…, One World Under Doom, Future Stars, The Beyond, Astonishing and more.
- **Autographs:** Authentic Marvel Comic Book Artist Autographs, Cordially Invited Autographs, Varied Visage: AoA Autographs, the Stan Lee & Steve Ditko Superfractors, and the Marvel Facsimile Autograph family (single/dual/triple/quad).
- **1/1s:** Comic Excerpts – Spider-Man, The One And Only Superfractors, 124 Sketch Cards and 2 Artist Originals.
- **Three-format pack odds** (Hobby / Value / Mega) plus **150 numbered parallels** with format exclusivity (Storm's Lightning = Hobby, RayWave = Value, X-Fractor = Mega).
- **Card gallery images** are included on the set page.`,
    tags: ["checklist", "box-config", "odds"],
    setId: 860,
  },
  {
    id: "203-resurgence-football-2025-added",
    title: "2025 Topps Resurgence Football Added",
    date: "2026-06-29T00:00:00Z",
    summary:
      "Added 2025 Topps Resurgence Football (full checklist, 749 cards, 19 subsets, card gallery images; box config/odds/parallels deferred).",
    description: `## 2025 Topps Resurgence Football

The complete checklist is now live: **749 cards across 19 subsets**, built directly from the official checklist.

- **Base Set (100)** and **Rookies (100)**, plus eight numbered insert subsets: Electro Lights, Perfect Fits, Wired, String Theory, Conductors, Protonyx, Voltaic and Circuit Breakers.
- **Autographs:** Base Signatures (70), Rookie Signatures (90), Arc Flash Autographs (22), Molecular Marks (21), Neon Initiates (26), Thermal Red Ink Autographs (20), Resurgence Rookie Relic Signatures (40) and Amped Up Rookie Relic Autographs (30).
- **Relics:** Radial Rookie Relics (30).
- **Card gallery images** are included on the set page.
- **Box config, pack odds and numbered parallels deferred** until published.`,
    tags: ["checklist"],
    setId: 859,
  },
  {
    id: "202-client-sort-created-at-fallback",
    title: "Set Listings Fall Back to Created Date Everywhere",
    date: "2026-06-27T01:00:00Z",
    summary:
      "The client-side set listing comparators (ChecklistSearch on the home and checklists pages, and the Sets coverage table) now fall back to created_at for undated sets, matching the index SQL sort so newly-added sets surface by recency instead of sinking alphabetically.",
    description: `## Client Sort: Recency Fallback Everywhere

The SQL index sort already fell back to \`created_at\` for undated sets, but the client components re-sorted the results with the old "undated sets last" rule, overriding it. They now mirror the SQL exactly.

- **ChecklistSearch** (home page and \`/checklists\`) and the **Sets coverage table** (\`/sets\`) now sort by \`release_date ?? created_at\` descending, with name ascending as the tiebreaker.
- **No re-shuffle:** the client order now matches \`COALESCE(release_date, created_at) DESC, name ASC\`, so the ~776 sets without a release date surface by when they were added rather than sinking to the bottom alphabetically.`,
    tags: ["feature"],
  },
  {
    id: "201-index-sort-created-at-fallback",
    title: "Index Sort Falls Back to Created Date for Undated Sets",
    date: "2026-06-27T00:00:00Z",
    summary:
      "The checklists index sort now falls back to created_at for sets without a release_date, so newly-added sets surface by recency instead of sinking to the bottom. Also set the 2026 Topps Knockout UFC release date (June 26, 2026).",
    description: `## Index Sort: Recency Fallback

The set listing previously pushed every set without a \`release_date\` to the very bottom, so freshly-added checklists could be buried even when they were the newest thing on the site.

- **Fallback sort:** the index now orders by \`COALESCE(release_date, created_at) DESC\`, so an undated set surfaces by when it was added rather than sinking below every dated set.
- **Knockout UFC dated:** set the **2026 Topps Knockout UFC** release date to **June 26, 2026** (street date), so it now sorts by its real release.`,
    tags: ["feature"],
    setId: 858,
  },
  {
    id: "200-knockout-ufc-2026-added",
    title: "2026 Topps Knockout UFC Added",
    date: "2026-06-24T22:00:00Z",
    summary: "Added the full 2026 Topps Knockout UFC checklist — 737 cards across a 100-card base set and 25 autograph, relic, and insert subsets, with as-printed serial numbers, multi-signer duals/trios/quads, and the AKA Ink nicknames preserved. Box config is in; pack odds are deferred until Topps publishes them.",
    description: `## 2026 Topps Knockout UFC

The complete checklist is now live: **737 cards across 26 subsets**, built directly from the official Topps checklist.

- **Base Set (100):** 35 veterans plus 65 rookies (#36–100, all RC), with a 13-step parallel ladder from Bronze /299 down to Platinum 1/1.
- **Autographs:** Knockout Autographs (57), Octagon Warriors Signatures (28), Collageagraphs (27), Inception Signatures (25), AKA Ink (18, on-card nicknames preserved), Distinctive Signs (9), plus booklet autos.
- **Multi-signer cards:** Dynamic Duels (9×2), Triumphant Trios (4×3), UFC Staredown Signatures (10×2), Quad Autograph Booklets (6×4), Final Face Off (10×2) and Octagon Successors (30×2) are stored as single cards with all signers joined.
- **Autograph relics & relics:** Tier 1 Dual Relic Autographs, Knockout Autographed Relics, Autographed Fight Mat Relics, Triple Threads Autographed Relics, Knockout Relics (51), 1-2 Combo Relics, Triple Threads Relics and UFC Relics.
- **Inserts:** Knockout Artists, Instant Arrival, Fight DNA and a 100-card Museum Collection.
- **As-printed names preserved:** intentional source variants are kept distinct (e.g. base "MarQuel Mederos" vs auto "Marquel Mederos"; "Dricus Du Plessis" vs "Dricus du Plessis").
- **Box config (Hobby):** 8 cards/pack, 4 packs/box, 8 boxes/case — 3 premium autographs per box (one an autograph relic).
- **Pack odds deferred:** per-card pull odds aren't published yet, so they're omitted for now.`,
    tags: ["checklist", "box-config"],
    setId: 858,
  },
  {
    id: "199-cactus-jack-image-and-phantom-subset-removal",
    title: "Cactus Jack: Set Image Added, Phantom \"All-Star Game Autographs\" Subset Removed",
    date: "2026-06-24T20:00:00Z",
    summary: "Added the box image for 2025-26 Topps Chrome Cactus Jack Basketball and removed the phantom \"All-Star Game Autographs\" subset — a super-short-print exclusive that isn't in the product's official checklist. Its 20 cards and 5 parallels were deleted; no players were orphaned (all 20 appear in other Cactus Jack subsets).",
    description: `## Cactus Jack — Image Added & Phantom Subset Removed

Two corrections to **2025-26 Topps Chrome Cactus Jack Basketball**.

- **Set image:** the set now uses its own box image instead of an external link.
- **"All-Star Game Autographs" removed:** this subset isn't in the product's official checklist — it was a super-short-print exclusive offering that had been erroneously recorded. Removed the subset, its **20 cards** (ASGV-*) and **5 parallel rows** (Base, Orange /25, Black /10, Red /5, SuperFractor /1). No \`pack_odds\` keys referenced it, so odds were unaffected.
- **No orphaned players:** all 20 subjects (incl. Cooper Flagg, Victor Wembanyama, and legends like Allen Iverson and Kevin Garnett) also appear in other Cactus Jack subsets, so no player rows needed removal and none were left with zero cards.

The remaining checklist is unchanged: Base Set (100), Utopia Highlights (40), Jacked Up (40), LA Flame Legends (20), Astrovision (20), Cactus Mode (20), Base Autograph Variation (49), Cactus Ink (49). The separately-flagged "Sicko Stars" subset was left intact pending its own confirmation.`,
    tags: ["checklist"],
    setId: 23,
  },
  {
    id: "198-chrome-disney-2026-movies-and-fixes",
    title: "2026 Topps Chrome Disney: Movies, Smarter Team Display, and Multi-Signer Counts",
    date: "2026-06-24T18:00:00Z",
    summary: "Entertainment sets now label the team field as \"Movie,\" and the character-list team shown for each subject is the most-frequent franchise instead of an alphabetical accident — so Mickey, Donald, and Goofy correctly read \"Mickey & Friends\" instead of a stray MLB jersey-crossover team. Also fixed multi-signer autograph counting so co-signers like Mrs. Incredible and Dale finally show their cards, and corrected a mislabeled triple auto.",
    description: `## 2026 Topps Chrome Disney — Movie Labeling & Multi-Signer Fixes

A set of display and data corrections for the Disney release (and improvements that apply site-wide).

- **"Team" → "Movie" for character sets:** The set and character pages now label the team field as **Movie** for entertainment (character-role) sets, matching the existing Athlete→Character labeling. Role-based, so any future character set inherits it automatically.
- **Most-frequent franchise, not alphabetical:** The character list previously showed each subject's *alphabetically-last* team, which for the Mickey & Friends MLB jersey-crossover cards surfaced a stray MLB team (e.g. Mickey as "St. Louis Cardinals"). It now shows the **most-frequent** team, so Mickey, Donald, and Goofy all correctly read **Mickey & Friends**. None of the legitimate per-card MLB jersey data was changed. This applies to every set, not just Disney.
- **Multi-signer cards now count for every signer:** Co-signers on dual/triple autographs were not being counted, so characters who only appear as a co-signer showed zero cards. Counting now includes co-signer links site-wide — **Mrs. Incredible** (Dual Auto with Mr. Incredible) and **Dale** (Triple Auto) now correctly show their cards, and co-signers inherit the card's movie (Mrs. Incredible → *The Incredibles*).
- **Triple Auto correction:** A triple autograph was stored with one signer mislabeled as the "Chip & Dale" duo. It's now the three distinct signers **Chip + Dale + Pluto**, with the standalone "Chip & Dale" duo card elsewhere left intact.
- No remaining characters list zero cards.`,
    tags: ["feature", "checklist"],
    setId: 846,
  },
  {
    id: "197-tier-one-baseball-2026-added",
    title: "2026 Topps Tier One Baseball Added",
    date: "2026-06-24T12:00:00Z",
    summary: "Added the full 2026 Topps Tier One Baseball checklist — 1,702 cards across a 100-card three-tier base and 44 autograph, relic, and autograph-relic subsets, with tier-scoped numbered parallels, multi-subject duals/triples, and 7 celebrity cut signatures. Box config is in; pack odds are deferred until Topps publishes them.",
    description: `## 2026 Topps Tier One Baseball

A premium, autograph- and relic-dense MLB release. The complete checklist is now live: **1,702 cards across 47 subsets**, parsed directly from the official Topps checklist.

- **Base (100 cards, three tiers, each its own parallel ladder):** Tier 1 (#1–20, /99), Tier 2 (#21–70, /125), Tier 3 (#71–100, Blue /125, all RC). Tier-scoped parallels run up through Holo Platinum Blue 1/1 and Printing Plates 1/1.
- **Autographs & relics:** 44 subsets including Prime Performers, Break Out, Tier One Talent, Cut Signatures, Limited Lumber, Bat Knobs, Prodigious Patches and more — nearly all serially numbered, with full ladders where Topps lists them.
- **Multi-subject cards:** Dual Autographs (9), Triple Autographs (2), Dual Player Relics (22) and Autographed Dual Relics Bat (12) are stored as single cards with their multiple signers/subjects joined.
- **Cut Signatures (59, all 1/1):** classified as autographs. Seven are non-athlete cut signatures — Claude Monet, Henry Ford, George Patton, John Denver, Marvin Gaye, Orville Wright and Thomas Jefferson — stored as celebrity subjects.
- **Box config (Hobby):** 4 cards/pack, 1 pack/box, 12 boxes/case — 2 autographs + 1 memorabilia + 1 base/parallel per box.
- **Pack odds deferred:** per-card pull odds aren't published yet, so the calculator shows box structure and hardest-pull (the numerous 1/1s) but skips per-card odds for now.`,
    tags: ["checklist", "box-config"],
    setId: 856,
  },
  {
    id: "196-cactus-jack-orphan-players-cleanup",
    title: "Removed Zero-Card Players from 2025-26 Topps Chrome Cactus Jack Basketball",
    date: "2026-06-23T18:00:00Z",
    summary: "Removed 17 orphaned player rows that lingered in the Cactus Jack athlete list with zero cards after the base rebuild (including Andrew Nembhard, who isn't on the official checklist). Also added a site-wide audit check so a set can never list a player with no cards.",
    description: `## Cactus Jack — Orphaned Zero-Card Players Removed

The earlier Base Set rebuild cleared the old (wrong) appearances but left **17 set-scoped player rows behind with no cards**, so they still surfaced in the athlete list showing zero cards — among them **Andrew Nembhard**, who isn't on the official checklist.

- **17 orphan rows removed** (Andrew Nembhard, Bilal Coulibaly, Coby White, Dejounte Murray, Derrick White, Domantas Sabonis, Evan Mobley, GG Jackson II, Jaden Ivey, Jaden McDaniels, Naji Marshall, Naz Reid, OG Anunoby, Ochai Agbaji, Reed Sheppard, Stephon Castle, Toumani Camara). Every one had zero appearances anywhere, so the rows were safe to delete outright — players are set-scoped, so no other set was affected.
- The Cactus Jack athlete list now contains only the **145 players who actually have a card**; Jayson Tatum and the rest of the real checklist are untouched.

**New standing check:** \`scripts/audit-set-completeness.ts\` now reports any set that lists a player with zero appearances, so this class of leftover can't go unnoticed after future rebuilds.`,
    tags: ["checklist"],
    setId: 23,
  },
  {
    id: "195-autograph-tab-classification-flag",
    title: "Autograph Subsets Tab Correctly Even Without \"Auto\" in the Name",
    date: "2026-06-23T16:00:00Z",
    summary: "Pack-odds tab grouping and the break-hit autograph pool now read the is_autograph flag as the single source of truth, instead of keyword-matching subset names. Fixes autograph subsets whose names don't contain \"auto\"/\"signature\" — like Cactus Ink — that were showing under Insert Odds and being left out of autograph pull odds.",
    description: `## Autograph Classification Now Driven by the Flag

Two odds code paths still classified subsets as autographs by string-matching the name for "auto", "signature", "graph", or "relic". Autograph subsets whose names use none of those words — **Cactus Ink** (Ink = on-card autograph), Milky Way Marks, Equinox, and similar — slipped through and were treated as plain inserts.

- **Set page Insert/Autograph Odds tabs** (\`categorize\`) now resolve each odds key against the set's \`is_autograph\` subset names first, so e.g. every "Cactus Ink …" odds row lands under **Autograph Odds**.
- **Break Hit Calculator autograph pool** (\`buildOddsPool\`) now reads \`is_autograph\` instead of its keyword list (which notably lacked "ink"), so these subsets count toward autograph pull odds.

The athlete page already grouped by the flag, so its Autographs tab was correct. This is a logic-only fix — no checklist or database changes — that makes the \`is_autograph\` flag the consistent source of truth across surfaces so classification can't drift on name wording again.`,
    tags: ["feature"],
  },
  {
    id: "194-cactus-jack-reconciliation",
    title: "Checklist Reconciled: 2025-26 Topps Chrome Cactus Jack Basketball",
    date: "2026-06-18T16:00:00Z",
    summary: "Reconciled the full Cactus Jack checklist against the authoritative Topps release. Corrected the 100-card Base Set and populated seven previously empty subsets — Utopia Highlights, Jacked Up, LA Flame Legends, Astrovision, Cactus Mode, Base Autograph Variation, and Cactus Ink — for 338 cards across the official subsets. Existing parallels and pack odds were preserved untouched.",
    description: `## 2025-26 Topps Chrome Cactus Jack Basketball — Full Checklist Reconciliation

The prior checklist was built from a source that did not match the official Topps release, leaving seven subsets as empty shells and the Base Set populated with the wrong 100 subjects. This pass reconciles the entire set against the authoritative checklist.

- **Base Set corrected to the official 100** (e.g. #1 is now Jayson Tatum). Cleared and rebuilt to match the published checklist.
- **Seven subsets populated** (cards only — existing parallels and pack odds preserved): **Utopia Highlights** (UH-, 40), **Jacked Up** (JU-, 40), **LA Flame Legends** (LFL-, 20), **Astrovision** (AST-, 20), **Cactus Mode** (CM-, 20), **Base Autograph Variation** (BV-, 49), and **Cactus Ink** (CI-, 49).
- **338 appearances** written across the Base Set and the seven official subsets; 45 new player records created and existing set-scoped players reused.

**Data-fidelity notes:** Adou Thiero now appears correctly at Base #96 and Cactus Ink CI-AT (both rookies). Two subsets carried over from the old source — **All-Star Game Autographs** and **Sicko Stars** — are not in the official checklist but have attached parallels, so they were **flagged and left intact** rather than deleted. "Portland Trailblazers" was normalized to "Portland Trail Blazers" and the lowercase BV-Lm card code was preserved as published.`,
    tags: ["checklist"],
    setId: 23,
  },
  {
    id: "193-signature-class-veteran-base-68",
    title: "Missing Card Added: Veteran Class Base #68 (Signature Class Basketball)",
    date: "2026-06-18T15:00:00Z",
    summary: "Added the missing Veteran Class Base #68 — Nick Smith Jr. (Charlotte Hornets) — to 2025-26 Topps Signature Class Basketball, completing the subset's 1-100 sequence.",
    description: `## 2025-26 Topps Signature Class Basketball — Veteran Class Base #68

A completeness audit surfaced a single genuine gap in the **Veteran Class Base** subset: card **#68** was missing while #67 and #69 were present, and the chrome twin subset confirmed the number belonged to **Nick Smith Jr. (Charlotte Hornets)**.

Added the one missing card to close the gap. The subset's base sequence is now contiguous from **1 to 100** (100 cards). No other cards, parallels, or odds were changed.`,
    tags: ["checklist"],
    setId: 838,
  },
  {
    id: "192-chrome-disney-odds-parallels",
    title: "Pack Odds + Numbered Parallels: 2026 Topps Chrome Disney",
    date: "2026-06-17T16:00:00Z",
    summary: "Attached the seven-format box configuration, nested pack odds (784 odds entries), and 150 numbered parallels across 31 subsets of 2026 Topps Chrome Disney. The Break Hit Calculator and parallels/odds tabs are now live, with format-exclusive parallels (Mega-only X-Fractors, Value-only RayWaves) appearing only under their formats.",
    description: `## 2026 Topps Chrome Disney — Pack Odds & Numbered Parallels

Attached pack odds and numbered parallels to the existing Chrome Disney checklist — no card data, subjects, or subset records were changed.

**Seven box formats:** Hobby, Value Box (CEE/EA/SE), and Mega Box (CEE/EA/SE). Each carries its own pack-odds column, so format-exclusive parallels surface only where they exist — **X-Fractors are Mega-exclusive**, **RayWave is Value-exclusive**, and the rest follow the published sheet.

- **150 numbered parallels across 31 subsets** (139 numbered), driven by a universal color-to-print-run convention with per-subset overrides.
- **784 pack-odds entries** spanning the seven formats; the Base ladder leads with N:1 odds (Refractor down to the 1:6,686 Superfractor in Hobby).
- Superfractors (1/1) and a handful of low-numbered hits display their print run on the Numbered Parallels tab even where the odds sheet lists no pack-odds row for them.

**Data-fidelity notes:** Ten subsets in the odds sheet have no checklist counterpart and were skipped (sketch-card and hard-signed autograph inserts — Sketch Cards Gold/Black, Disney/Pixar Internal Artists Sketch, Authentic Autographs, Cars Authentic Autographs, Disney Channel Autograph Variation, and the Disney Princesses/Dual/Triple/Quad Autographs). The One and Only / Walt subsets were left bare (no parallels). The Lilo & Stitch Shadowbox parallel naming follows the odds sheet (Orange/Black/Red Refractor) rather than the earlier Kaleidoscope/Shimmer/RayWave list, for calculator consistency.`,
    tags: ["box-config", "odds", "checklist"],
    setId: 846,
  },
  {
    id: "191-ga4-engagement-instrumentation",
    title: "Engagement Analytics: Calculator, Filters, and Tab Tracking",
    date: "2026-06-15T18:00:00Z",
    summary: "Added GA4 engagement instrumentation for four key interactions — the Break Hit Calculator (debounced), the checklists sport filter, and the set and athlete page tabs. All events are fire-and-forget through a new analytics helper and never touch the UX path.",
    description: `## GA4 Engagement Instrumentation

Wired four custom GA4 events through a new \`src/lib/analytics.ts\` helper. Every call is fire-and-forget: it no-ops during SSR, no-ops when \`gtag\` is absent, and swallows any error, so analytics can never break or block an interaction.

- **\`calculator_adjust\`** — fires when the Break Hit Calculator's box/case quantity settles. A 400 ms debounce collapses rapid stepping into a single event carrying the final value (\`set_slug\`, \`box_type\`, \`quantity\`, \`quantity_unit\`).
- **\`sport_filter\`** — fires when a sport pill is selected on the checklists page (\`sport\`, with \`All\` when cleared).
- **\`set_tab_click\`** — fires on user-initiated set-page tab changes (\`set_slug\`, \`tab_name\`); the default-tab mount fires nothing.
- **\`athlete_tab_click\`** — same rule for athlete-page tabs (\`athlete_slug\`, \`tab_name\`).

Frontend-only change with no data migration. The GA4 helper is distinct from the existing internal \`trackEvent\` (player-event API) and is aliased where both are imported to avoid collisions.`,
    tags: ["feature"],
  },
  {
    id: "190-pristine-premier-league",
    title: "New Set: 2025-26 Topps Pristine Premier League",
    date: "2026-06-15T12:00:00Z",
    summary: "Added 2025-26 Topps Pristine Premier League — the second Premier League set after Merlin and a premium, autograph-heavy chrome release. 686 cards across 22 subsets: 200 base, 10 inserts, 11 autograph/auto-relic subsets, and a dual-autograph subset. Single-format 'Tri-Stack' flat pack odds; box config and print runs deferred.",
    description: `## 2025-26 Topps Pristine Premier League

The second EPL set on Checklist² (after Merlin), a premium chrome release leaning heavily on autographs. **686 cards across 22 subsets**: 200 base, 10 inserts (Precisionaries, Pure Strike, Generational, Perseverance, Amped, Pearlescent, Pristine Seasons, Glacier, Pristine Ivory, The Grail), eight single-subject autograph subsets, a dual-autograph subset, and four autograph-relic subsets.

**Single format ("Tri-Stack"), flat pack odds.** Hardest pulls: Day 1 Pristine Black and Rookie Jumbo Relic Autographs Pristine Black, both 1:8,235. The Base ladder leads with N:1 odds (Refractor 2:1, Top Corner 1:1). Box configuration and per-card print runs are deferred — all parallel print runs are NULL pending publication, so the Break Hit Calculator stays inert and the "most likely to pull" question is correctly skipped until a box config arrives.

**Data-fidelity notes:** mononyms stored verbatim (Kevin, André, Murillo, Jair, Evanilson, Savinho, Beto, Casemiro, Amad); a G- prefix collision (Generational G-1…G-10 vs The Grail's single G-7) resolved by scoping to subset; six subset-name reconciliations between the odds sheet and the checklist; and Pristine Pairs dual autographs modeled via the co-player join table (15 cards, 2 subjects each). The source listed 76 Pristine Autographs under a header claiming 77 — shipped as the 76 actually enumerated. EPL club logos are unavailable, so clubs fall back to the neutral placeholder.`,
    tags: ["checklist", "odds"],
    setId: 855,
  },
  {
    id: "189-cosmic-chrome-wwe-parallels",
    title: "Numbered Parallels Added: 2026 Topps Cosmic Chrome WWE",
    date: "2026-06-14T16:00:00Z",
    summary: "Attached 59 numbered parallel rows across 14 subsets of 2026 Topps Cosmic Chrome WWE, including the full 11-rung Base cosmic ladder (/299 down to 1/1). Parallels now display their print runs in the parallels tab. Pack odds are still pending, so the Break Hit Calculator remains inert for this set until odds attach.",
    description: `## 2026 Topps Cosmic Chrome WWE — Numbered Parallels

Added the cosmic parallel ladders (print runs only) to 14 subsets. Consistent color-to-print-run mapping across the set: Magenta Cosmos /299, Purple Nebula /150, Blue Moon /99, Green Space Dust /75, Gold Interstellar /50, Orange Galactic /25, Black Eclipse /10, Red Flare /5, Superfractor 1/1, plus unnumbered Refractor and Nucleus Refractor.

- **Base** gets the full 11-rung ladder (/299 → 1/1, plus the two unnumbered Refractors).
- **Galaxy Greats, Extraterrestrial Talent, Galactic Showdown, Star Clusters** get the 6-rung ladder (/99 → 1/1).
- **Cosmic Chrome Autograph Variation, Milky Way Marks, Equinox Autographs, Solar Flares Signatures, Starfractor** get the 4-rung autograph-tier ladder (/25 → 1/1).
- **Light Years, Cosmic Dust, Hyper Nova, Geocentric** get a Superfractor 1/1 only.

Pack odds remain pending — the parallels display their \`/#\` in the parallels tab, but the Break Hit Calculator stays inert for this set until odds are attached separately. All other subsets (e.g. Planetary Pursuit) and the base card data were left untouched.`,
    tags: ["checklist"],
    setId: 848,
  },
  {
    id: "188-ufc-freedom-250-box-config",
    title: "Box Config Added: 2026 Topps UFC Freedom 250",
    date: "2026-06-14T12:00:00Z",
    summary: "Attached the Hobby box configuration for 2026 Topps UFC Freedom 250 (5 cards per pack, 1 pack per box). The Break Hit Calculator and the 'most likely to pull' AEO question are now active, driven by the existing pack odds.",
    description: `## Box Config: 2026 Topps UFC Freedom 250

The box configuration arrived (the set was created with configs TBA) and is now attached: a single Hobby format of **5 cards per pack, 1 pack per box**. With a box config present alongside the existing pack odds, the Break Hit Calculator is enabled and the AEO "which fighter are you most likely to pull" question now renders (it was correctly skipped at creation).

**Auto-or-relic guarantee modeled via odds, not a hard guarantee**: each box guarantees one autograph *or* relic hit — not a guaranteed autograph. The auto guarantee is left at 0 so the calculator does not overstate autograph odds; the existing Autographs and Relics pack odds already model the hit rates correctly against a 1-pack box. A box-config note documents the guarantee for readers.

**Print runs unchanged**: every card is serial-numbered /150 or lower, but per-parallel ladder values remain unpublished, so all parallel print runs stay NULL pending a future backfill — the /150 ceiling is a description detail, not per-card data.`,
    tags: ["box-config"],
    setId: 854,
  },
  {
    id: "187-ufc-freedom-250",
    title: "New Set: 2026 Topps UFC Freedom 250",
    date: "2026-06-11T12:00:00Z",
    summary: "Added 2026 Topps UFC Freedom 250 — a compact America 250-themed UFC release with 117 cards across 6 subsets (Base, UFC Dollar, Founding Fighters, Stamp of Approval, Relics, Autographs) and flat single-format pack odds. Box configuration is TBA and print runs are pending publication.",
    description: `## 2026 Topps UFC Freedom 250

America 250-themed UFC release, out June 12, 2026: 117 cards across 6 subsets — Base (30), UFC Dollar (30), Founding Fighters (5), Stamp of Approval (20), Relics (10), and Autographs (22). The 30-fighter roster spans legends (McGregor, GSP, Silva, Khabib, Liddell, Hughes, Penn) and current names (Topuria, Pereira, Chimaev, Jones).

**Suffix-style hit numbering**: Relics and Autographs are keyed to the fighter's base card number as {n}-R and {n}-A (e.g. Topuria is 6, 6-R, and 6-A). Gaps are as printed — Autographs exist for 22 of 30 base numbers, Relics for 10.

**Pack odds attached flat** (single format, 47 entries). Hardest pull: Founding Fighters Foilfractor at 1:1,400. The Autographs ladder is non-monotonic as printed (Green 1:71 is rarer than Gold 1:11). UFC Dollar has no Blue parallel — encoded by key absence.

**Pending data**: box configuration is TBA (calculator shows the standard unavailable message until it lands); cards are serial-numbered but print run values are unpublished, so all 47 parallel rows carry NULL print runs pending a backfill.

**Source label corrections** (Topps checklist errors): "Presidental Seal" was a mislabel for the SO- subset, canonically **Stamp of Approval**; the odds sheet's "Sticker Autographs" refers to autograph type, not subset name — stored as **Autographs**. Odds sheet typo 126UFCWH read as 26UFCWH (Autographs Purple 1:12).`,
    tags: ["checklist", "odds"],
    setId: 854,
  },
  {
    id: "186-chrome-ufc-pack-odds",
    title: "Pack Odds + Breaker Box Config for 2026 Topps Chrome UFC — First Four-Format Set",
    date: "2026-06-10T16:00:00Z",
    summary: "Attached full nested pack odds for 2026 Topps Chrome UFC across four formats — Hobby, Breaker, Value, Mega — the first four-format set on the site. Added the missing Breaker box config (1 pack × 12 cards, 3 autographs guaranteed, 8 boxes per case). Break Hit Calculator and AEO Q&A (most-likely-pull, hardest-pull) now live for the set.",
    description: `## 2026 Topps Chrome UFC Pack Odds

First four-format set: ~552 odds entries across Hobby (141), Breaker (136), Value (138), and Mega (137). Added the Breaker box config (12 cards per pack, 1 pack per box, 8 boxes per case, 3 autographs guaranteed); top-level keys follow the lowercase convention (hobby/breaker/value/mega) used by box_config and every other multi-format set.

**Format exclusivity by key absence**: Geometric Refractor ladders (base + all autograph subsets) are Breaker-only; RayWave and X-Fractor are Value-only; Mini Diamonds is Mega-only; the classic inserts plus Prism/Negative/Sonar/UFC Glove/OctaFractor/FrozenFractor are Hobby-only. Breaker has no plain Base odds — its packs are filled by the Geometric ladder and autos. Per-pack hit rates are highest in Breaker (3 autos in a single 12-card pack), as expected.

**Parser note**: the sheet contains per-pack multiples ("5:1", "4:1", "2:1", "1:1"). The shared \`parseOddsToDenom\` utility already handles generic A:B ratios (no extension needed) — verified 5:1 → 5.0/pack, 1:1 → 1.0, no NaN in any format.

**Source normalizations** (applied before attach): "Geomtric" → "Geometric", "Superfractors" → "Superfractor", "FrozenFractors(#'d ...)" → "FrozenFractor", "X-Fractors" → "X-Fractor". Key prefixes aligned to DB subset names: "All-Action" → "All Action", "Allen & Ginter" → "Allen and Ginter", "Kings & Queens" → "Kings and Queens", "Base Autograph Variations" → "Base Cards Autograph Variations". All "2025 Chrome UFC Buyback" rows deliberately excluded (no checklist entries in this set).

**Known data gaps**: "UFC Debut Patch Autographs" odds keys are attached but the subset has no checklist entries yet, so they display in the odds tables without entering the calculator pool or hardest-pull rankings. Hidden Gems Citrine/Alexandrite/Painite parallels likewise have odds but no parallel rows.`,
    tags: ["odds", "box-config"],
    setId: 840,
  },
  {
    id: "185-attraction-role-mixed-set-backfill",
    title: "New 'Attraction' Subject Role + Role Backfill for Disneyland 70th and 30 Years of Toy Story",
    date: "2026-06-10T14:00:00Z",
    summary: "Added 'attraction' to the subject_role enum and flipped the two mixed entertainment sets deferred from the Disney Neon backfill: Toy Story (157 character, 84 sketch_artist) and Disneyland 70th (377 attraction, 77 sketch_artist, 26 celebrity). Set pages now label sidebars and Q&A by majority role — 'Attractions' for Disneyland 70th.",
    description: `## Attraction Role + Mixed-Set Role Backfill

Added \`attraction\` to the subject_role enum (schema + AEO nouns) for park rides, props, and moments. Attraction sets skip team questions — the team field is empty for all Disneyland 70th attraction appearances, so there is no park-land data to drive a "Which land has the most cards" question.

Backfill by appearance bucket (subjects appearing only in Sketch Cards subsets → sketch_artist; only in autograph subsets → celebrity; remainder per set):

- **2025 Topps 30 Years of Toy Story**: 157 → character (incl. autograph subjects — voice-actor signings filed under character names), 84 → sketch_artist (real Pixar/Topps artists).
- **2025 Topps Disneyland 70th Anniversary**: 377 → attraction (rides, props, moments), 77 → sketch_artist, 26 → celebrity (voice actors/imagineers, e.g. Ben Burtt, Bret Iwan).

Set and athlete pages derive labels from the majority role per set, so Disneyland 70th now shows "Attractions" and asks "Which attraction has the most cards…". Also extended the sidebar label mapping to cover celebrity, sketch_artist, and attraction (previously fell back to "Athletes").

Known cosmetic limitation: in mixed sets the Q&A noun is set-wide, so Disneyland 70th's autograph question labels its celebrity signers as "attraction".`,
    tags: ["feature"],
  },
  {
    id: "184-merlin-base-odds-keys",
    title: "Fix Merlin Premier League Base Parallel Odds Not Displaying",
    date: "2026-06-10T12:00:00Z",
    summary: "Base Odds tab showed 'No base parallel odds' for 2026 Topps Merlin Premier League because its base parallel pack_odds keys were odds-sheet-verbatim bare names (Refractor, Mojo, RayWave...). Renamed 35 keys (21 Hobby, 14 Value) to the 'Base {Parallel}' convention. Also fixes the Break Hit Calculator, which was silently missing all base parallel entries.",
    description: `## Merlin Premier League Base Parallel Odds Fix

Root cause: the UI's \`categorize()\` filter classifies pack odds keys as base parallels only when they start with "Base". Merlin's base parallel keys were stored verbatim from the odds sheet as bare parallel names ("Refractor", "Mojo", "Vintage Merlin", "RayWave"...), so the Base Odds tab rendered empty and \`buildOddsPool\` silently dropped all base parallel entries from the Break Hit Calculator.

Renamed only base parallel keys (scoped to keys exactly matching the Base subset's parallel names) to "Base {Parallel}" in both format objects: 21 Hobby keys and 14 Value keys. All odds values preserved; format exclusivity preserved (Mojo/Vintage Merlin remain Hobby-only, RayWave/VHS/Battle of Britpop remain Value-only). Insert and autograph keys untouched. Verified Hobby ladder 1:3 (Refractor) through 1:5,712 (SuperFractor), Value ladder including RayWave 1:2 and Battle of Britpop 1:51, and break calculator now computing with base entries included.

Note: 2026 Topps Chrome Black Baseball has the same bare-key pattern for its main base ladder (Refractor → Superfractor render under Inserts, not Base Parallels) — flagged for a future pass.`,
    tags: ["odds"],
    setId: 853,
  },
  {
    id: "183-seo-aeo-followups",
    title: "SEO/AEO Follow-ups: Character Roles Backfilled, Meta Description Clamp, Base-Tier Parallel Detection",
    date: "2026-06-09T12:00:00Z",
    summary: "Backfilled subject_role athlete→character for 2026 Topps Disney Neon (339) and 2025 Topps Chrome Deadpool (131) so Overview Q&A asks about characters and shows/films. Meta descriptions now clamp to ≤160 chars via tiered clause-dropping. Parallel-ladder clause now detects base-tier subsets by token (e.g. \"Veterans Class Base\") instead of exact names.",
    description: `## SEO/AEO Follow-ups

**Role backfill (data)**: 2026 Topps Disney Neon (339 subjects) and 2025 Topps Chrome Deadpool (131 subjects) were stored as subject_role='athlete'; both are all-character sets and were flipped to 'character', so their Overview Q&A now reads "Which character has the most cards…" and "Which show or film has the most cards…". Two entertainment sets were audited and deliberately left unchanged because they mix real people with characters/attractions: Disneyland 70th Anniversary (480 — attractions, moments, and real cast members) and 30 Years of Toy Story (241 — characters plus Pixar artists).

**Meta description clamp (template)**: descriptions now use a 3-tier fallback mirroring the title approach — full template → condensed ("…pack odds, parallels, and box configs. Free break hit calculator.") → minimal ("{name} checklist, pack odds, parallels, and box configurations.") — always dropping whole clauses at >160 chars, never truncating mid-word.

**Base-tier parallel detection (template)**: the parallel-ladder Q&A clause previously matched only subsets named exactly "Base Set"/"Base"/"Base Cards". It now detects any non-autograph subset containing "Base" as a discrete token (e.g. "Veterans Class Base", "Rookie Class Chrome Base II") and aggregates parallels across all detected base-tier subsets, so sets like Signature Class now render their full base parallel ladder.`,
    tags: ["feature"],
  },
  {
    id: "182-seo-aeo-overhaul",
    title: "SEO/AEO Overhaul: Metadata, Overview Q&A, and Structured Data for All Set Pages",
    date: "2026-06-08T12:00:00Z",
    summary: "Every set page now generates SEO metadata (title templates, meta descriptions, OG/Twitter tags), a data-computed summary paragraph, a conditional Q&A section (up to 13 question types), and Dataset + FAQPage JSON-LD. Also fixed the blank Overview tab on mobile.",
    description: `## SEO/AEO Overhaul for Set Pages

All set pages now ship full search and answer-engine optimization, computed entirely from existing checklist data at ISR generation time — no database changes.

**Metadata**: 3-tier title fallback ("Checklist, Pack Odds & Break Calculator" → "Checklist & Pack Odds" → "Checklist"), computed meta descriptions, canonical URLs, Open Graph and Twitter cards with set sample images.

**Overview tab**: data-computed summary paragraph (release year, manufacturer, card/subset/base/autograph/parallel counts, release date, box formats) plus a conditional FAQ section covering up to 13 question types: total cards, autograph subsets, top subjects by cards and autographs, most likely break hit (reuses the break calculator math in a bulk per-set computation), team leaders, rookies, parallel ladder and print-run range, hardest pulls, release date, box formats, and insert sets. Questions are subject-role aware (athlete/character/celebrity; character sets ask about "show or film" instead of "team") and skip cleanly when data is missing (e.g., no break-hit question when box config is TBA).

**Structured data**: Dataset + FAQPage JSON-LD on every set page, with FAQPage mirroring the rendered Q&A 1:1.

**Bug fix**: the mobile Overview tab was rendering blank — the mobile content area was missing the Overview branch entirely.`,
    tags: ["feature"],
  },
  {
    id: "181-merlin-premier-league-2026",
    title: "2026 Topps Merlin Premier League — Full Checklist with Dual-Format Odds",
    date: "2026-06-09T12:00:00Z",
    summary: "Added 2026 Topps Merlin Premier League: 714 cards across 20 subsets — first Premier League set with a full checklist. Dual-format (Hobby + Value) pack odds AND complete print runs, the most complete data package of any set this session.",
    description: `## 2026 Topps Merlin Premier League

First Premier League set with full checklist data. 200-card base with 24 parallels (Mojo/Vintage Merlin Hobby-exclusive; RayWave/VHS/Battle of Britpop Value-exclusive), 13 insert subsets, 5 autograph subsets, and 1 autograph relic subset. Full dual-format pack odds (Hobby + Value) with complete print runs.

Notable handling: mononym athletes stored as printed (Kevin, André, Murillo, Jair, Evanilson, Savinho, etc.); "Jimmy Floyd HasselbainkLeeds United" concatenation typo normalized; first non-ASCII card numbers (MV-MØ, MY-MØ, ST-EMØ); MB- prefix shared between Magic in His Boots (numeric) and Merlin's Match Ball Signatures (initials) — resolved via subset scoping; MB-14 gap preserved per source (39 cards); 6 multi-subject Spellbinding Trios (3 athletes each via co-player join table); per-card team variations preserved (Jordan Henderson on Brentford + vintage Liverpool trio, Joe Cole on West Ham + Chelsea). EPL club logos pending — neutral placeholder fallback renders for all 20 clubs.`,
    tags: ["checklist", "odds", "box-config"],
    setId: 853,
  },
  {
    id: "180-backfill-player-image-ids",
    title: "Backfill Player Image IDs Across All Sets",
    date: "2026-05-28T12:00:00Z",
    summary: "Root cause: players are per-set rows, so new sets created fresh rows without NBA/MLB/UFC IDs. Backfilled 1,304 image references by matching player names across sets. Signature Class went from 0/259 to 239/259 NBA IDs.",
    description: `## Player Image ID Backfill

Root cause diagnosed: player headshot images resolve via external IDs (nba_player_id, mlb_player_id, ufc_image_url) stored on per-set player rows. When new sets are seeded, fresh player rows are created without these IDs, even though the same player exists in other sets with IDs populated. Backfilled by matching player names: 266 NBA IDs, 562 MLB IDs, 2 UFC URLs, 474 image_url values. Future seed scripts should include an ID-backfill step after creating player rows.`,
    tags: ["feature"],
  },
  {
    id: "179-athletes-teams-toggle",
    title: "Add Athletes/Teams Toggle to Set Leaderboard",
    date: "2026-05-27T18:00:00Z",
    summary: "Set leaderboard sidebar now has an Athletes/Teams toggle. Teams view aggregates Total Cards, Autographs, Inserts, and Numbered by team with athlete count per team. Rookies-only filter hidden in Teams view.",
    description: `## Athletes/Teams Leaderboard Toggle

Added a two-option toggle (Athletes | Teams) to the set page leaderboard. Teams view groups by card-level team string, summing stats across all athletes on that team. Shows team name + "N Athletes" count. Column sorting works across both views. Rookies-only filter is hidden (but state preserved) in Teams view. Single shared component handles both mobile and desktop layouts.`,
    tags: ["feature"],
  },
  {
    id: "178-fix-signature-class-base-odds",
    title: "Fix Base Odds Tab for Signature Class Basketball",
    date: "2026-05-27T14:00:00Z",
    summary: "Fixed categorize() function to recognize 'Veteran Class Base' and 'Rookie Class Chrome Base' pack odds keys as base parallels. Base Odds tab was empty because keys didn't start with 'Base'.",
    description: `## Fix Signature Class Base Odds Tab

Root cause: the \`categorize()\` function in SetDetailClient used \`startsWith("base")\` to classify pack odds keys as base parallels. Signature Class Basketball uses keys like "Veteran Class Base Magenta" and "Rookie Class Chrome Base Refractor" which don't start with "base". Updated to also match keys containing "class base" or "class chrome base". Pack odds data was present (4 box types: Hobby, Hobby Jumbo, Value, Mega with 80+ base keys each) — pure rendering filter issue.`,
    tags: ["feature"],
    setId: 838,
  },
  {
    id: "177-star-wars-masterwork-2025",
    title: "2025 Topps Star Wars Masterwork — Full Checklist",
    date: "2026-05-27T12:00:00Z",
    summary: "Added 2025 Topps Star Wars Masterwork with 100 base cards, 7 insert subsets, 6 auto subsets (incl. duo/trio/quad/10-signer book cards), 3 relic subsets, 4 auto-relic subsets, and 4 sketch card subsets. 1,422 total cards, 208 sketch artists, full parallel matrix and pack odds.",
    description: `## 2025 Topps Star Wars Masterwork

Massive Star Wars set with 25 subsets. 100 base cards with 12 parallels (incl. 4 printing plates). Insert subsets: Under Disguise, Fall of the Chosen One (scenes), Galactic Die Cut Pods, Short Circuit, BB-8 (scenes), Lothal Jedi Temple Mortis Gods puzzle, buybacks. On Card Autographs (96 cards, 11 parallels), Duo (10), Trio (5), Quad (5), Ultimate Book Card (4 cards with 10 signers each). Relic subsets: Skeleton Crew, Relic Cards, ROTJ Film Cel (91 1/1s). Auto-relic subsets: Skeleton Crew, Autograph Relic Cards, ROTJ Film Cel, Pen Autograph Relic. 208 sketch artists added with new \`sketch_artist\` subject role. Full pack odds (111 keys).`,
    tags: ["checklist"],
    setId: 847,
  },
  {
    id: "176-articles-page-redesign",
    title: "Redesign /articles Page with Hero + Sidebar + Compact Row Layout",
    date: "2026-05-21T12:00:00Z",
    summary: "Restructured /articles page into fixed-slot layout: 1 hero (left 2/3) + 3 sidebar articles (right 1/3) + compact text-only row (positions 5-8) + remainder list. Sidebar no longer grows unbounded.",
    description: `## Articles Page Redesign

Replaced the unbounded sidebar layout with a Business Insider-style fixed-slot structure. Hero article takes left 2/3 with large image, sidebar shows exactly 3 articles with thumbnails, compact row shows positions 5-8 as text-only cards with category tags and read times. Read time now calculated from article body word count (200 wpm). Category tag derived from first tag, uppercased. Layout degrades gracefully with fewer articles.`,
    tags: ["feature"],
  },
  {
    id: "175-cactus-jack-article",
    title: "Article: 2025-26 Topps Chrome Cactus Jack Basketball Release Guide",
    date: "2026-05-20T22:00:00Z",
    summary: "Published complete release guide for Cactus Jack Basketball covering the 18-tier parallel rainbow, autograph structure, insert breakdowns, break calculator odds, and longshot chase cards. Added Featured Article card to set detail Overview tabs.",
    description: `## Cactus Jack Basketball Release Guide

Published the first article using the new Featured Article card on set detail Overview tabs. The article covers the full product breakdown: 18-tier parallel rainbow with Cactus Jack Refractor /41, two on-card autograph subsets at 1:208 pack odds, five insert tiers (Utopia Highlights, Jacked Up, LA Flame Legends, Astrovision, Cactus Mode), break hit calculator scenarios for 1 box / 1 case / 2 cases, and the longshot odds ranking. Featured Article card now appears on any set's Overview tab when a matching article exists by setId.`,
    tags: ["feature"],
    setId: 23,
  },
  {
    id: "174-cactus-jack-box-config",
    title: "Cactus Jack Basketball — Hobby Box Config + Release Date",
    date: "2026-05-20T20:00:00Z",
    summary: "Added Hobby box configuration (4 cards/pack, 20 packs/box, 12 boxes/case) and updated release date to June 19, 2026.",
    description: `## Cactus Jack Basketball — Box Config

Hobby box configuration: 4 cards per pack, 20 packs per box, 12 boxes per case. Release date updated from 2026-02-13 to 2026-06-19. Confirms the "Base 4:1" pack odds (4 base cards per pack).`,
    tags: ["box-config"],
    setId: 23,
  },
  {
    id: "173-cactus-jack-parallels",
    title: "2025-26 Topps Chrome Cactus Jack Basketball — Parallel Matrix + Pack Odds",
    date: "2026-05-20T18:00:00Z",
    summary: "Attached 74 parallels and 60 pack odds keys to Cactus Jack Basketball. 19-tier base ladder (Base through SuperFractor 1/1), 9-tier insert ladder, 2-tier case hits, 5-tier auto ladder. Created empty shells for 6 new subsets pending card data.",
    description: `## 2025-26 Topps Chrome Cactus Jack Basketball — Parallel Matrix

Replaced old parallels with correct sell sheet data. 19-tier base ladder including Cactus Jack Refractor /41 and Red Mini-Diamond Refractor /5. Standard insert ladder (9 tiers) for Utopia Highlights, Jacked Up, LA Flame Legends, and existing Sicko Stars. Case hit ladder (Base + SuperFractor only) for Astrovision and Cactus Mode. Auto ladder (5 tiers) for Base Autograph Variation, Cactus Ink, and existing All-Star Game Autographs. 6 new subset shells created pending card checklist data. Base parallel odds use "4:1" format (4 base cards per pack).`,
    tags: ["checklist"],
    setId: 23,
  },
  {
    id: "172-midnight-ufc-parallels",
    title: "2026 Topps Midnight UFC — Parallel Matrix + Pack Odds",
    date: "2026-05-20T16:00:00Z",
    summary: "Attached 86 parallels and full pack odds to 2026 Topps Midnight UFC. 10-tier base ladder (Base through Black Light 1/1), 5 standard insert subsets, 4 case hit subsets, 4 auto subsets, and Fight Glove Relic Autographs with unique Daybreak /8.",
    description: `## 2026 Topps Midnight UFC — Parallel Matrix

86 parallel rows attached across 15 subsets with full pack odds (86 odds keys). Base ladder: Base, Zodiac, Morning /125, Twilight /99, Dusk /75, Moon Beam, Moonrise /25, Midnight /12, Daybreak /5, Black Light 1/1. Fight Glove Relic Autographs uses Daybreak /8 (not /5) — only subset with non-standard Daybreak print run. Source pack odds typo corrected: "Fight Glove Midnight 1:825" → "Fight Glove Black Light 1:825" per actual parallel ladder. Twilight name collision handled correctly — both a /99 parallel tier and a case hit insert subset coexist.`,
    tags: ["checklist"],
    setId: 835,
  },
  {
    id: "171-chrome-disney-2026",
    title: "2026 Topps Chrome Disney — Full Checklist",
    date: "2026-05-20T12:00:00Z",
    summary: "Added 2026 Topps Chrome Disney with 200 base cards, 10 image variations, 27 insert subsets, 4 facsimile auto subsets, and MLB Home Jersey Set. 476 total cards across 348 characters. Parallels/odds pending.",
    description: `## 2026 Topps Chrome Disney

Full entertainment checklist spanning 50+ Disney properties. 200 base cards with [RC] tags for debut characters. 10 Base Card Image Variations deduped to existing characters (Maui/Mini Maui, Jack Sparrow/Captain Jack Sparrow, Agent P/Perry the Platypus, etc.). Anniversary subsets: Moana 10th, HSM 20th, Cars 20th, Monsters Inc 25th, Darkwing Duck 35th, Alice in Wonderland 75th, Dumbo 85th, Winnie the Pooh 100th. Scene/quote subsets: Iconic Moments, TRON TEK, Cars 20th. Facsimile autographs including dual (6), triple (5), and quad (3) multi-subject cards. Mickey/Donald/Goofy MLB Home Jersey Set (30 cards). Walt Disney tagged as celebrity. Parallels and pack odds pending sell sheet.`,
    tags: ["checklist"],
    setId: 846,
  },
  {
    id: "170-mobile-scroll-optimization",
    title: "Optimize Mobile Scroll Performance",
    date: "2026-05-19T16:00:00Z",
    summary: "Progressive rendering for set list (48 cards initially, loads more on scroll). Lazy-loaded images with explicit dimensions. Resized oversized set thumbnails.",
    description: `## Mobile Scroll Optimization

Replaced rendering all ~830 sets at once with progressive loading via IntersectionObserver (48 cards initially in gallery, 60 in compact, loads more as user scrolls). Added lazy loading and explicit width/height to all set thumbnail images to prevent layout reflow. Resized oversized set images (several were 2-3MB, now 200-400KB after resize to 800px max width).`,
    tags: ["feature"],
  },
  {
    id: "169-chrome-uwcl-2025",
    title: "2025-26 Topps Chrome UEFA Women's Champions League — Full Checklist",
    date: "2026-05-19T12:00:00Z",
    summary: "Added 2025-26 Topps Chrome UEFA Women's Champions League with 100 base cards (95 vets/rookies + 5 Future Stars), 10 insert subsets, 5 autograph subsets, 2 auto-relic subsets. 372 total cards across 117 players. Parallels pending sell sheet.",
    description: `## 2025-26 Topps Chrome UEFA Women's Champions League

Full women's soccer checklist with 14 clubs (FC Barcelona, Chelsea FC, Arsenal FC, OL Lyonnes, FC Bayern München, Manchester United, Real Madrid C.F., Paris Saint-Germain, VfL Wolfsburg, Juventus, F.C. Twente, Oud-Heverlee Leuven, AS Roma, Paris FC). Insert subsets: Poetic Precision, Finals Destination, Queens of Football, Inside Look, Dreamballer, Helix, Arise, Noble One, Oslo at Night, UWCL Chrome Trophy. Autograph subsets include Chrome Dual (10 same-team pairs) and Chrome Triple (6 same-team trios). Auto-relic subsets: Official Draw Card and Chrome Premium. Parallels pending sell sheet.`,
    tags: ["checklist"],
    setId: 845,
  },
  {
    id: "168-autograph-structural-flag",
    title: "Fix Autograph Tab Filtering with Structural is_autograph Flag",
    date: "2026-05-13T23:00:00Z",
    summary: "Added is_autograph column to insert_sets table. Autograph tab now uses structural flag instead of name matching, fixing Insignia Ink, Elevated Ink, Coaches Ink, and other branded auto subsets that were missing from autograph displays.",
    description: `## Structural Autograph Flag

Added \`is_autograph\` boolean column to insert_sets table, backfilled across 462 subsets. Athlete page Autographs tab, set detail page autograph counts, and break hit calculator now use the flag instead of keyword matching on subset names. Fixes branded auto subsets like Insignia Ink, Elevated Ink, Coaches Ink, Shadow Scripts, and Manuscripts that weren't being classified as autographs because their names didn't contain "auto" or "signature".`,
    tags: ["feature"],
  },
  {
    id: "167-fix-duplicate-base-rows",
    title: "Fix Duplicate Base Rows in Parallel Ladder Display",
    date: "2026-05-13T22:00:00Z",
    summary: "Removed redundant Base/subset-header rows from athlete page parallel tables. Sets with an explicit 'Base' parallel no longer render a duplicate row.",
    description: `## Fix Duplicate Parallel Rows

Base Parallels tab and Inserts/Autographs tabs on athlete pages were rendering duplicate rows when a subset's parallel list included an explicit "Base" parallel entry. The code pushed a standalone "Base" row AND iterated the parallels list (which also contained "Base"), producing two identical rows. Now skips the standalone row when the parallels list already includes a Base entry.`,
    tags: ["feature"],
  },
  {
    id: "166-exalted-odds-slug-backfill",
    title: "Attach Pack Odds to Exalted WWE + Backfill Missing Player Slugs",
    date: "2026-05-13T20:00:00Z",
    summary: "Attached per-subset pack odds to 2025 Topps Exalted WWE. Backfilled 1,023 missing player slugs across 5 sets (Exalted WWE, Pristine Euro, Finest Football, Bowman Uni Best, Cosmic Chrome Football).",
    description: `## Pack Odds + Slug Backfill

**Pack Odds:** Attached full per-subset pack odds JSON to 2025 Topps Exalted WWE (set 60) covering all 20 subsets. Odds now render in the set detail page tabs.

**Slug Backfill:** Root cause: recent Python seed scripts (Finest Football, Bowman Uni Best, Cosmic Chrome Football, Exalted WWE) used a \`get_or_create()\` helper that didn't generate slugs. Older scripts included a slugify step at the end. Backfilled 1,023 player slugs across 5 affected sets. Slugify now handles diacritics (Bálor→balor) via unicode normalization. All future seed scripts must include the slug generation step.`,
    tags: ["feature"],
  },
  {
    id: "165-exalted-wwe-2025",
    title: "2025 Topps Exalted WWE — Full Checklist",
    date: "2026-05-13T14:00:00Z",
    summary: "Added 2025 Topps Exalted WWE with 100 base cards, 13 autograph subsets, 6 memorabilia subsets. 390 total cards, 182 wrestlers. Multi-subject cards for rivalries, tag teams, and quad relics.",
    description: `## 2025 Topps Exalted WWE

Full WWE checklist with 100 base cards, 7 main auto subsets (Exalted Autographs, Streamline Signatures, Ambient Autographs, Insignia Ink, Elevated Ink, Black and White Signatures, Apparition Autographs), 6 special auto subsets (John Cena: The Last Time Is Now, Celebrating Cena, Rock Retrospective, Triple H Tribute, Superstar Rivalry Signatures, Superstar Rivalry Variation Signatures), and 6 memorabilia subsets (Exalted Relics, Mega Materials, Rivaled Relics, Tag Team Relics, Quad Relics, John Cena: The Last Time Is Now Relic). 96 parallels attached with pack odds. Stage-name quotes preserved (Cody Rhodes, Steve Austin, Bret Hart, etc.). Historical franchise names preserved (Houston Oilers for Earl Campbell).`,
    tags: ["checklist"],
    setId: 60,
  },
  {
    id: "164-cosmic-chrome-football-2025",
    title: "2025 Topps Cosmic Chrome Football — Checklist (Parallels Pending)",
    date: "2026-05-13T12:00:00Z",
    summary: "Added 2025 Topps Cosmic Chrome Football with 200 base cards, 22 insert subsets (incl. 10 Planetary Pursuit planets), and 4 autograph subset shells. 715 cards, 229 athletes. Parallels, box config, and pack odds pending sell sheet.",
    description: `## 2025 Topps Cosmic Chrome Football

Full checklist (non-auto) with 200 base cards (100 veterans + 100 rookies), Light Speed, Extraterrestrial Talent, Stars in the Night, Star Clusters (15 dual-subject), Light Years (legends), Cosmic Dust, Cos Play, Supernova, 10 Planetary Pursuit subsets (Sun through Pluto, same 10 players each), Base Cards Constellation Variation (100), Starfractor (100), and Planetarium (25). Four autograph subset shells created (Cosmic Chrome Autograph Variation, Solar Flares Signatures, Equinox Autographs, First Flight Signatures) pending checklist data. Parallels, box config, and pack odds deferred until sell sheet arrives.`,
    tags: ["checklist"],
    setId: 844,
  },
  {
    id: "163-fix-recently-added-badge",
    title: "Fix Recently Added Badge and Unify Data Loaders",
    date: "2026-05-12T22:00:00Z",
    summary: "Recently Added badge now derives from created_at (5-day window) instead of release_date. Unified homepage and /checklists on shared listSets() query helper.",
    description: `## Fix Recently Added Badge

The "Recently Added" badge was based on release_date within 7 days of today, which missed sets with future release dates (e.g., Finest Football releasing May 15 but added to the database on May 11). Now uses a new \`created_at\` column on the sets table with a 5-day window. Badge appears automatically when a set is added and ages off without manual intervention. Both homepage and /checklists now use a shared \`listSets()\` query helper to guarantee identical data.`,
    tags: ["feature"],
  },
  {
    id: "162-bowman-uni-best-2025",
    title: "2025-26 Bowman University Best Basketball — Full Checklist",
    date: "2026-05-12T20:00:00Z",
    summary: "Added 2025-26 Bowman University Best Basketball with 100 base cards, 6 insert subsets, 6 autograph subsets, 4 auto-relic subsets. 618 total cards across 116 athletes and 5 coaches.",
    description: `## 2025-26 Bowman University Best Basketball

Full college basketball / NIL prospect checklist. 100 base cards, insert subsets (Tone Setters, Bowman Masterpieces, Breaking Barriers), 3 case hit subsets (Let's Go, Top Billing, Big Energy), autograph subsets (Best of 2025, Greatness Awaits, Iso Signatures, Coaches Ink, Dual/Triple Autographs Refractor), and 4 auto-relic subsets (Prospect Jumbo/Dual Relic, Let It Rain, Game Graphs with patch variants at /2). First set with coach subjects (Cori Close, Jon Scheyer, Kelvin Sampson, Lindsay Gottlieb, Todd Golden).`,
    tags: ["checklist"],
    setId: 843,
  },
  {
    id: "161-signature-class-parallels",
    title: "2025-26 Topps Signature Class Basketball — Release Date + Parallel Matrix",
    date: "2026-05-12T18:00:00Z",
    summary: "Set release date to May 28, 2026. Attached 159 parallels across 21 subsets with Hobby, Retail, and Hobby/Retail exclusivity tags.",
    description: `## 2025-26 Topps Signature Class Basketball

Release date set to May 28, 2026. Full parallel matrix attached: 4 base subsets (Veteran Class, Rookie Class, Veteran Class Chrome, Rookie Class Chrome) with distinct ladders, 8 insert subsets with shared 5-parallel ladder, 5 case hit subsets (Hobby and Retail exclusive), and 4 autograph subsets (paper and chrome ladders). 159 total parallels: 122 Hobby/Retail, 27 Retail exclusive, 10 Hobby exclusive.`,
    tags: ["checklist"],
    setId: 838,
  },
  // ─── May 12, 2026 ───────────────────────────────────────────────────────
  {
    id: "160-subject-role",
    title: "Add Subject Role Classification",
    date: "2026-05-12T12:00:00Z",
    summary: "Added subject_role field to distinguish athletes, coaches, celebrities, and characters. VeeFriends characters, Finest Fans celebrities, Content Condors creators, and Dana White backfilled. Set pages now use dynamic labels (e.g., 'Characters in Set' for VeeFriends).",
    description: `## Subject Role Classification

New \`subject_role\` column on the players table classifies each subject as athlete (default), coach, celebrity, or character. Backfilled 321 VeeFriends characters, 9 Finest Fans celebrities, 9 Content Condors creators, and 4 Dana White entries. Set detail and athlete detail pages now derive their sidebar and stat labels from the dominant role in the set — VeeFriends shows "Characters in Set" instead of "Athletes in Set". Added glossary entry for Subject Role.`,
    tags: ["feature"],
  },
  // ─── May 15, 2026 ───────────────────────────────────────────────────────
  {
    id: "159-finest-football-2025-parallels",
    title: "2025 Topps Finest Football — Parallel Matrix + Breaker's Delight",
    date: "2026-05-15T14:00:00Z",
    summary: "Attached 192 parallels across Hobby and Breaker's Delight products. Added exclusivity column to parallels table. Tiered base ladders (Common/Uncommon/Rare) with Geometric Delight exclusives.",
    description: `## 2025 Topps Finest Football — Parallel Matrix

Attached the full parallel matrix with product exclusivity tags. 134 Hobby parallels and 58 Delight (Breaker's Delight) parallels across base, insert, and autograph subsets. Tiered base ladders: Common (21), Uncommon (20), Rare (19). Five auto subsets share a 12-parallel ladder. Insert Ladder A (Reflash, Torchers, Power Kings, Creators, Team Finest) has 14 parallels each. 92 Finest and Headliners have Superfractor only. Added Breaker's Delight box config (1 pack/box, 3 autos + 2 case inserts + 5 geometric parallels). New \`exclusivity\` column on parallels table supports per-product filtering.`,
    tags: ["checklist"],
    setId: 842,
  },
  {
    id: "158-finest-football-2025",
    title: "2025 Topps Finest Football — Full Checklist",
    date: "2026-05-15T12:00:00Z",
    summary: "Added 2025 Topps Finest Football with 300 tiered base cards (Common/Uncommon/Rare), 16 insert subsets, and 7 autograph subsets. 788 total card appearances across 261 athletes.",
    description: `## 2025 Topps Finest Football

Full checklist added with tiered base set structure: 100 Common, 100 Uncommon, 100 Rare. 16 insert subsets including Reflash, Torchers, Creators, 92 Finest, Nightmare Fuel, and Landmark Metal Series. 7 autograph subsets including Finest Autographs, Rookie Finest Autographs (52 cards), Flashback Autographs, Finest Greats Autographs, and Finest Fans Autographs (celebrity fans). Parallel ladder mirrors 2025-26 Topps Finest Basketball with Refractor, X-Fractor, Geometric, and numbered variants. Historical team names preserved (Washington Redskins, Oakland Raiders, San Diego Chargers, Los Angeles Raiders).`,
    tags: ["checklist"],
    setId: 842,
  },
  // ─── May 8, 2026 ────────────────────────────────────────────────────────
  {
    id: "157-fix-athlete-counts",
    title: "Fix Athlete Page Card Count Aggregation",
    date: "2026-05-11T16:00:00Z",
    summary: "Fixed recompute script to count numbered parallels instead of summing print run values. Fixed missing print runs on Hoops insert parallels. Broadened autograph detection to include dual/triple subsets.",
    description: `## Fix Athlete Page Card Count Aggregation

Fixed the recompute-unique-cards script: the "Numbered" stat was incorrectly summing print run values (e.g., 275+249+199+...) instead of counting the number of numbered parallels. Fixed missing print_run values on Hoops Hobby insert parallels (Pixel Burst Purple through Platinum, Light Burst Purple through Platinum). Added "dual" and "triple" to autograph detection keywords so Hoops Rookie Duals/Triples count as autographs.`,
    tags: ["feature"],
  },
  {
    id: "156-hoops-parallels",
    title: "2025-26 Topps Hoops Basketball — Full Parallel Matrix",
    date: "2026-05-11T14:00:00Z",
    summary: "Added Retail parallel ladders (Light Burst, Rainbow, Green Hoops, Orange Hoops) alongside existing Hobby parallels. 215 total parallels across 28 insert sets.",
    description: `## 2025-26 Topps Hoops Basketball — Full Parallel Matrix

Added 43 Retail parallels across base sets and insert subsets. Base cards now have both Hobby (Rainbow, Pixel Burst) and Retail (Light Burst, Green Hoops, Orange Hoops) ladders. Retail inserts (Hardwired, The Buzz, Net to Net, Jam-Packed) have Light Burst ladder. Created Boom Shaka Laka retail case hit subset. Corrected Dunkumentory spelling to Dunk-Umentory per sell sheet. 215 total parallels.`,
    tags: ["checklist"],
    setId: 834,
  },
  {
    id: "155-chrome-veefriends-2026",
    title: "2026 Topps Chrome VeeFriends — Full Checklist",
    date: "2026-05-11T12:00:00Z",
    summary: "Complete checklist with 200 base cards, 21 insert sets, 83 parallels, 78 pack odds entries. 330 characters/subjects including VeeFriends characters, content creators, and sketch artists.",
    description: `## 2026 Topps Chrome VeeFriends — Full Checklist

200-card base set with 31 parallel variations (Refractor, Sapphire, Mega Mini-Diamonds, Value Yellow/Blast Off). 21 insert sets: Topps 1986 (25), Manga Speckle (100), Chalkboard (20), Content Condors (6), Original Sketch Selections (5), Neon Lights (20), Infinite Sapphire (5), VeeFriends Variants (12), Stellar Haze (20), Balance Battles (10 dual), Iconics (20), Erupt! (20), MegaHeads (25 Mega exclusive), Hidden Gems (5), Comic Clippings (10 relics), Content Condors Autographs (8), Blank Canvas (1), Sketch Cards (111 artists). Gary Vee Autograph Parallel modeled as base parallel. 78 hobby pack odds entries.`,
    tags: ["checklist", "odds"],
    setId: 841,
  },
  {
    id: "154-overview-tab",
    title: "Set Detail Pages — Overview Tab",
    date: "2026-05-08T16:00:00Z",
    summary: "Added Overview tab as the default landing view on set detail pages. Shows at-a-glance stats, coverage status, release date, and box configuration.",
    description: `## Set Detail Pages — Overview Tab

New Overview tab added as the first and default tab on all set detail pages. Includes at-a-glance stats (athletes, total cards, card types, autographs, parallel types, total parallels), coverage status dots (checklist, numbered parallels, box config, pack odds), release date, and box configuration cards showing per-format details (cards/pack, packs/box, boxes/case, autos/box, notes).`,
    tags: ["feature"],
  },
  {
    id: "153-chrome-ufc-parallels-fix",
    title: "2026 Topps Chrome UFC — Corrected Parallels & Box Config",
    date: "2026-05-08T14:00:00Z",
    summary: "Replaced auto-generated parallels with correct per-subset parallel ladders. 234 parallels across base, inserts, and autos with box-exclusive variants (Hobby/Mega/Value/Delight). Box config added for 3 formats.",
    description: `## 2026 Topps Chrome UFC — Corrected Parallels & Box Config

Replaced 176 auto-generated parallels with 234 correct parallels matching the official sell sheet. Base set has 39 parallels including box-exclusive variants: Hobby (Refractor, Prism, OctaFractor, FrozenFractor), Mega (X-Fractor, Mini Diamonds), Value (UFC Glove, RayWave), Delight (Geometric). Insert parallels organized by group: Standard (12 per set), Hobby-exclusive (4 per set), Retail-exclusive (9 per set). Autograph parallels include Geometric Refractor variants for Delight. Box config added for Hobby (8x12, 2 autos), Mega (8x6), Value (4x6). Pack odds pending.`,
    tags: ["checklist"],
    setId: 840,
  },
  {
    id: "152-chrome-ufc-2026",
    title: "2026 Topps Chrome UFC — Full Checklist",
    date: "2026-05-08T12:00:00Z",
    summary: "Complete checklist with 200 base cards, 21 insert sets, 10 autograph sets, 25 dual Split Decision cards, and 176 parallels across 240 athletes.",
    description: `## 2026 Topps Chrome UFC — Full Checklist

200-card base set with 17 parallel variations. 21 insert sets: Sapphire Selections (15), Infinite (10), All Action (50), 1986 Topps (20), Striking Distance (30), Big Ticket (25), Split Decision (25 dual cards), Fight Night Flashback (20), Pulse Check (15), Youthquake (15), Global Warriors (25), Allen and Ginter (30), Manifesting Moments (10), In Your Face (15), Impact Point (20), Immortal Force (30), Radiating Rookies (20), Kings and Queens (20), Helix (10), Hidden Gems (5), Let's Go (5). 10 autograph sets: Base Cards Autograph Variations (89), 1986 Topps Signatures (30), Chrome Lineage Autographs (29), Marks of Champions (10), Octagon Legends (10), Future Stars (20), Quoted Autographs (20), Topps 2009 Variation Signatures (28), Vanquisher Ink (44). 240 athletes, 895 appearances.`,
    tags: ["checklist"],
    setId: 840,
  },
  // ─── May 6, 2026 ────────────────────────────────────────────────────────
  {
    id: "151-ucc-chrome-parallels",
    title: "2025-26 Topps Chrome UEFA Club Competitions — Numbered Parallels Added",
    date: "2026-05-06T14:00:00Z",
    summary: "Added 122 numbered parallels across 27 new insert sets including base, inserts, autographs, relics, and silver packs.",
    description: `## 2025-26 Topps Chrome UEFA Club Competitions — Numbered Parallels Added

Added numbered parallels across all insert sets including base (26 parallels: Raindrops, FlowFractors, Foils down to 1/1 FoilFractor), 5 standard inserts (Roots, Trophy Chasers, Best of the Best, Born Champ, 8Bit Shots), 8 chase inserts, 8 autograph sets (Base Card/Future Stars/Teammates Dual/Roots/Legendary Numbers/1955/Marks of Excellence), 4 relic sets, and Ultimate Stage Chrome silver pack cards.`,
    tags: ["checklist"],
    setId: 43,
  },
  {
    id: "150-athlete-6-stat-strip",
    title: "Athlete Page — Expanded 6-Stat Strip",
    date: "2026-05-06T12:00:00Z",
    summary: "Expanded the athlete page stat strip from 4 to 6 stats, adding Autographs and Autograph Parallels counts.",
    description: `## Athlete Page — Expanded 6-Stat Strip

Expanded the athlete page stat strip from 4 to 6 stats, adding Autographs and Autograph Parallels counts alongside the existing Card Types, Total Cards, Numbered, and 1/1s. Mobile stat strip now scrolls horizontally to fit all 6 values.`,
    tags: ["feature"],
  },
  // ─── May 2, 2026 ────────────────────────────────────────────────────────
  {
    id: "149-mls-chrome-odds",
    title: "2025 Topps Chrome MLS — Pack Odds Added",
    date: "2026-05-02T12:00:00Z",
    summary: "Full pack odds added across 5 box formats (Hobby, Value, Hanger, Mania, Sapphire) covering base parallels, inserts, and autographs.",
    description: `## 2025 Topps Chrome MLS — Pack Odds Added

Full pack odds added across 5 box formats: Hobby (125 entries), Value (69), Hanger (64), Mania (43), Sapphire (29). 186 total odds entries covering base parallels, inserts (Big City Strikers, Class of Their Own, Elimination, Fast Lane, Pearlers, Helix, MVP, The Grail), and autographs (Chrome Autographs, MLS Renaissance, Dual Autographs, Topps 1995, MLS All-Timers, Mania, Sapphire Selections).`,
    tags: ["odds"],
    setId: 6,
  },
  // ─── April 29, 2026 ──────────────────────────────────────────────────────
  {
    id: "148-toy-story-full",
    title: "2025 Topps 30 Years of Toy Story — Full Checklist",
    date: "2026-04-29T12:00:00Z",
    summary: "Complete checklist with 24 insert sets, 78 parallels, full hobby pack odds. 481 card appearances across 241 characters, actors, and sketch artists.",
    description: `## 2025 Topps 30 Years of Toy Story — Full Checklist

Complete checklist with hobby box config and full pack odds. Base (100), Image Variations (17), Pizza Planet Variation (27), Cone Variation (5), Pixar Ball Variation (31), 30 Years And Beyond (35), You've Got A Friend In Me (15 dual inserts), Falling With Style (10), So Play Nice (10), Topps 1995 (26), Al's Toy Barn (5), To Infinity… (2), …And Beyond (2), Toy Taaffeite (10), Art Of Toy Story (20), Sid Has Your Cards (10), Andy's Cards Shadowbox (10), The Claw Shadowbox (10), You. Are. A. Toy... Story Autographs (29), You've Got A Friend In Me Dual Autographs (13 dual), Golden Toys Shadowbox Autographs (10 /20), Toy Story Sketch Cards (74 artists), Studio Creations Sketch Cards (8), Executive Studio Creations Sketch Cards (2). 241 players, 481 appearances. Releases May 6, 2026.`,
    tags: ["checklist", "odds"],
    setId: 66,
  },
  // ─── April 28, 2026 ──────────────────────────────────────────────────────
  {
    id: "147-chrome-football-complete-odds",
    title: "2025 Topps Chrome Football — Complete Pack Odds",
    date: "2026-04-28T12:00:00Z",
    summary: "Replaced partial pack odds with complete odds across all 14 box formats. 505 unique odds entries covering every parallel pull rate.",
    description: `## 2025 Topps Chrome Football — Complete Pack Odds

Replaced partial pack odds with complete odds across all 14 box formats (hobby, fdi, jumbo, breakers_delight, sapphire, value_se/ea/cee, mega_se/ea/cee, hanger_se/ea, fanatics). Now includes all parallel pull rates for base, rookie, insert, and autograph sets. 505 unique odds entries with per-format breakdowns.`,
    tags: ["odds"],
    setId: 44,
  },
  // ─── April 27, 2026 ──────────────────────────────────────────────────────
  {
    id: "146-signature-class-basketball",
    title: "2025-26 Topps Signature Class Basketball — Full Checklist",
    date: "2026-04-27T18:00:00Z",
    summary: "Complete checklist with 45 insert sets, 561 pack odds, and 1,097 card appearances across 259 athletes. Includes 14 autograph sets with dual and triple autos.",
    description: `## 2025-26 Topps Signature Class Basketball — Full Checklist

Set created with 4 box formats and 45 insert sets. 561 pack odds entries. Base I (99), Base II (49), Base I Chrome (100), Base II Chrome (50). 13 insert sets including After Image, High Fidelity, Pure, Unfazed, Star Cast, Algorithm, Roses, Aristocrats, Monarchs of the Game, Fluidity, Leviathans, Odyssey, and Pressure Points. 14 autograph sets: Veteran Class Autographs (46), Veteran Class Chrome Autographs (46), Veteran Class Crystal Clear Autographs (37), Rookie Class Autographs (46), Rookie Class Chrome Autographs (46), Rookie Class Crystal Clear Autographs (45), Legends of Their Class Crystal Clear Autographs (10), Signature Blend (25), Shadow Scripts (25), Penstroke Signatures (29), Eternal Marks (19), Manuscripts (70), Dual Autographs (15), Triple Autographs (10). 259 athletes, 1,097 appearances. SP: Eternal Marks. SSP: Pressure Points.`,
    tags: ["checklist", "odds"],
    setId: 838,
  },
  // ─── April 29, 2026 ──────────────────────────────────────────────────────
  {
    id: "145-chrome-black-2026",
    title: "2026 Topps Chrome Black Baseball — Full Checklist",
    date: "2026-04-29T18:00:00Z",
    summary: "Complete set with 11 insert sets, 57 numbered parallels, and 556 card appearances across 264 athletes. Releases April 29, 2026.",
    description: `## 2026 Topps Chrome Black Baseball — Full Checklist

Complete set with hobby box config (2 packs + 1 encased auto per box). 11 insert sets with 57 numbered parallel tiers. Base (200), Rookie Design Variations (30), Chrome Black Autographs (111), Ivory Autographs (36 /50 base), Pitch Black Pairings (14 dual cards /30), Super Futures Autographs (22 /99), Paint It (19 /10), Damascus (30), Nocturnal (40), Depth Of Darkness (20), Home Field (20). 264 athletes, 556 appearances. No pack odds yet. Releases April 29, 2026.`,
    tags: ["checklist"],
    setId: 837,
  },
  // ─── April 26, 2026 ──────────────────────────────────────────────────────
  {
    id: "144-museum-collection-parallels",
    title: "2025 Topps Museum Collection Baseball — Numbered Parallels Added",
    date: "2026-04-26T12:00:00Z",
    summary: "Added 95 numbered parallels across 24 insert sets including Base (Bronze /35 through Emerald /1), autograph sets, relic sets, and multi-player sets.",
    description: `## 2025 Topps Museum Collection Baseball — Numbered Parallels Added

Added 95 numbered parallels across all 24 insert sets. Base Set (Bronze /35, Blue Topaz /25, Black Diamond /10, Diamond /5, Emerald /1, Printing Plates /1). Relic sets use Gold/Sapphire/Amethyst/Ruby/Emerald tiers. Autograph sets include Archival Autographs, Showpieces, Retrospective Signatures, Framed Autographs, Dual/Triple On Card Autographs, and Signature Swatches series. Book cards and cut signatures also included.`,
    tags: ["checklist"],
    setId: 42,
  },
  // ─── April 20, 2026 ──────────────────────────────────────────────────────
  // ─── April 21, 2026 ──────────────────────────────────────────────────────
  // ─── April 22, 2026 ──────────────────────────────────────────────────────
  // ─── April 23, 2026 ──────────────────────────────────────────────────────
  {
    id: "143-minimum-ratio-guard",
    title: "SP/SSP Detection Engine — Minimum Ratio Guard",
    date: "2026-04-23T23:00:00Z",
    summary: "Fixed detect-sp-ssp.ts to exclude inserts easier than the anchor from classification and threshold computation. Added per-tier checklist guards.",
    description: `## SP/SSP Detection Engine — Minimum Ratio Guard

Fixed \`detect-sp-ssp.ts\` to exclude inserts easier to pull than the anchor from SP/SSP classification and threshold computation. Added per-tier checklist size guards (SP: >50, SSP: >75). Threshold percentiles now computed only from ratio-eligible inserts, producing cleaner classifications for sets like 2026 Bowman Baseball where common inserts (1:6) coexist with rare inserts (1:5,000+). Eliminated the 0x ratio bug.`,
    tags: ["feature"],
  },
  {
    id: "142-dynamic-anchor-detection",
    title: "SP/SSP Detection Engine — Dynamic Anchor Detection",
    date: "2026-04-23T22:00:00Z",
    summary: "Updated anchor system with ordered fallback patterns and dynamic auto-detection. Now detects 13 sets (up from 12). Bowman anchor correctly resolves to Chrome Prospects Refractor.",
    description: `## SP/SSP Detection Engine — Dynamic Anchor Detection

Updated \`detect-sp-ssp.ts\` anchor system to use three tiers: (1) ordered pattern overrides per set name fragment, (2) global fallback hierarchy, (3) dynamic auto-detection finding the median chrome-type refractor key within 1:10 to 1:300 hobby odds range. Anchor source (override/global/dynamic) is logged for each set. Added Chrome Prospects Refractor as primary Bowman anchor pattern. Dynamic detection now finds anchors for Chrome F1, Chrome UFC, Finest Basketball, and Finest Premier League.`,
    tags: ["feature"],
  },
  {
    id: "141-bowman-baseball-2026",
    title: "2026 Bowman Baseball — Full Checklist and Odds",
    date: "2026-04-23T20:00:00Z",
    summary: "Complete set with 31 insert sets, 232 parallels, 1,281 appearances across 344 athletes, and 368 pack odds entries across 9 box formats. Releases May 13, 2026.",
    description: `## 2026 Bowman Baseball — Full Checklist and Odds

Complete set across 4 parts: 31 insert sets, 232 parallel tiers, 1,281 appearances across 344 athletes. Base (100), variations (53), Base Prospects (150), Chrome Prospects (150+150+11). 13 autograph sets (361 entries). 11 insert sets including Bowman Scouts Top 100, Patchwork (30), Electric Sluggers (25), Anime (29+7 Kanji), Final Draft (20), Crystallized (20), Bowman Spotlights (15). 368 pack odds entries across Hobby, Jumbo, Breaker's Delight, Mega SE/EA/CEE, and Value SE/EA/CEE. SP/SSP classifications: Anime, Patchwork, Final Draft as SP; Bowman Spotlights and Crystallized as SSP. Releases May 13, 2026.`,
    tags: ["checklist", "odds"],
    setId: 52,
  },
  {
    id: "140-stadium-club-baseball-odds",
    title: "2025 Topps Stadium Club Baseball — Parallels and Odds Added",
    date: "2026-04-22T18:00:00Z",
    summary: "Added complete pack odds across Hobby, Value SE/EA, Mega SE/EA, and Fat Pack SE/EA (488 total entries). Box config and set image updated.",
    description: `## 2025 Topps Stadium Club Baseball — Parallels and Odds Added

Added 488 pack odds entries across 7 box formats: Hobby (74), Value SE (69), Value EA (69), Mega SE (69), Mega EA (69), Fat Pack SE (69), Fat Pack EA (69). Covers base parallels, all insert parallels, and complete autograph set odds. Box config updated with Hobby, Mega, Blaster, Value, and Fat Pack configurations. Releases February 18, 2026.`,
    tags: ["odds", "box-config"],
    setId: 45,
  },
  {
    id: "139-sets-visibility",
    title: "Sets Visibility — Hidden Duplicate Sets",
    date: "2026-04-22T16:00:00Z",
    summary: "Added is_visible column to sets table. Hidden 2025 Bowman Draft Baseball Sapphire Edition (duplicate of 2025 Bowman Draft Sapphire Baseball) from listing pages. Sets remain accessible via direct URL.",
    description: `## Sets Visibility — Hidden Duplicate Sets

Added \`is_visible\` column to the sets table (default 1). Hidden the duplicate stub "2025 Bowman Draft Baseball Sapphire Edition" (set 54) from checklists, sets coverage, and break simulator listing pages. The set remains accessible via its direct URL. Listing queries now filter by \`is_visible = 1\`.`,
    tags: ["feature"],
  },
  {
    id: "138-bowman-basketball-rename",
    title: "2025-26 Bowman Basketball — Renamed",
    date: "2026-04-22T14:00:00Z",
    summary: "Removed 'Topps' from set name and slug. URL updated from /sets/2025-26-topps-bowman-basketball to /sets/2025-26-bowman-basketball. Empty duplicate stub deleted.",
    description: `## 2025-26 Bowman Basketball — Renamed

Removed "Topps" from the set name and slug to match official product branding. URL updated from \`/sets/2025-26-topps-bowman-basketball\` to \`/sets/2025-26-bowman-basketball\`. The old numeric URL still redirects. Empty duplicate stub set deleted. SP/SSP config and catalog entry updated to match.`,
    tags: ["feature"],
    setId: 34,
  },
  {
    id: "137-bowman-draft-sapphire",
    title: "2025 Bowman Draft Sapphire Baseball Edition — Verified",
    date: "2026-04-22T12:00:00Z",
    summary: "Verified full checklist: 200 base prospects, 30 Chrome Prospect Autographs, 15 Sapphire Selections Autographs, and 18 Sapphire Selections inserts. 19 parallel tiers, pack odds, and box config confirmed.",
    description: `## 2025 Bowman Draft Sapphire Baseball Edition

Full checklist verified with 263 total cards across 4 insert sets: Base (200 prospects), Chrome Prospect Autographs (30), Sapphire Selections Autographs (15), and Sapphire Selections (18 inserts). 19 parallel tiers including Padparadscha /1 and Superfractor /1. Pack odds and Hobby box config included.`,
    tags: ["checklist", "odds"],
    setId: 41,
  },
  {
    id: "136-donruss-fifa-part3",
    title: "2025-26 Donruss Road to FIFA World Cup 26 — Part 3",
    date: "2026-04-21T20:00:00Z",
    summary: "Seeded all autograph sets: Beautiful Game Autographs (41 cards), Beautiful Game Dual Autographs (9 dual cards), and Signature Series (44 cards). 393 total athletes, 1,001 total appearances.",
    description: `## 2025-26 Donruss Road to FIFA World Cup 26 — Part 3

Seeded all 3 autograph sets: Beautiful Game Autographs (41 players including legends Ronaldo, Luis Figo, Manuel Neuer, Angel Di Maria), Beautiful Game Dual Autographs (9 dual cards with co-player relationships — Harry Kane/Kyle Walker, Buffon/Donnarumma, etc.), and Signature Series (44 players including Lionel Messi, Kylian Mbappe, Harry Kane). Set now has 393 athletes across 1,001 total appearances. Per-player print run data documented in seed script for parallel reference.`,
    tags: ["checklist"],
    setId: 836,
  },
  {
    id: "135-donruss-fifa-part2",
    title: "2025-26 Donruss Road to FIFA World Cup 26 — Part 2",
    date: "2026-04-21T16:00:00Z",
    summary: "Seeded all 12 insert sets and 2 memorabilia sets — 398 total cards added. 348 athletes, 898 total appearances across 18 populated insert sets.",
    description: `## 2025-26 Donruss Road to FIFA World Cup 26 — Part 2

Seeded all 12 insert sets (Animation, Craftsmen, Dominators, Elite Series, Kaboom, Kaboom Oversize, Magicians, Net Marvels, Night Moves, Pitch Kings, Rookie Kings, Zero Gravity) and 2 memorabilia sets (Kit Kings, Kit Series). 398 new cards added bringing the total to 898 appearances across 348 athletes. Includes legends (Pele, Maradona, Beckenbauer, Ronaldo, Neymar) alongside current stars. Autograph sets coming in Part 3.`,
    tags: ["checklist"],
    setId: 836,
  },
  {
    id: "134-donruss-fifa-part1",
    title: "2025-26 Donruss Road to FIFA World Cup 26 — Part 1",
    date: "2026-04-21T12:00:00Z",
    summary: "Set created with box config, all 21 insert sets, 199 parallels, and 500 base cards seeded (250 Donruss + 250 Optic including Rated Rookies). Releases April 22, 2026.",
    description: `## 2025-26 Donruss Road to FIFA World Cup 26 — Part 1

Set created with 4 box formats (Hobby, Hobby International, Blaster, Fat Pack), 21 insert sets, and 199 parallel tiers. 500 base cards seeded: Base (200 veterans), Base - Rated Rookies (50 rookies), Base Optic (200), Base Optic - Rated Rookies (50). Covers 250 athletes across 25+ national teams. Insert and autograph cards coming in Part 2.`,
    tags: ["checklist"],
    setId: 836,
  },
  {
    id: "133-fix-crystallized-keys",
    title: "Fix Crystallized Key Mismatch — Bowman Basketball Odds",
    date: "2026-04-20T23:59:30Z",
    summary: "Corrected spelling of Crystallized NBA/NIL odds keys from single-l to double-l to match DB insert set names.",
    description: `## Fix Crystallized Key Mismatch — Bowman Basketball Odds

Corrected spelling of Crystallized NBA/NIL odds keys from single-l ("Crystalized") to double-l ("Crystallized") across all box types (Hobby, Jumbo, Breaker's Delight, Value) to match the DB insert set names. 24 odds keys renamed total.`,
    tags: ["odds"],
    setId: 34,
  },
  {
    id: "132-detect-dynamic-thresholds",
    title: "SP/SSP Detection Engine — Dynamic Percentile Thresholds",
    date: "2026-04-20T23:59:00Z",
    summary: "Updated detect-sp-ssp.ts to use per-set dynamic thresholds based on each set's own base insert odds distribution.",
    description: `## SP/SSP Detection Engine — Dynamic Percentile Thresholds

Updated \`detect-sp-ssp.ts\` to use per-set dynamic thresholds based on each set's own base insert odds distribution. Engine now focuses exclusively on base insert pull rates (excluding parallels, SuperFractors, and autograph sets). Uses 85th percentile for SP threshold and 95th percentile for SSP threshold, with a minimum sample size of 8 inserts before falling back to fixed ratio thresholds. Existing approved configs in \`spSspConfig.ts\` are unchanged.`,
    tags: ["feature"],
  },
  {
    id: "131-bowman-basketball-ssp",
    title: "2025-26 Topps Bowman Basketball — SSP Classifications Added",
    date: "2026-04-20T23:45:00Z",
    summary: "Added SSP classifications for Crystallized, Anime, and Bowman Spotlights insert sets (NBA and NIL variants). Updated detect-sp-ssp.ts anchor override for Bowman sets.",
    description: `## 2025-26 Topps Bowman Basketball — SSP Classifications Added

Added SSP classifications for Crystallized, Anime, and Bowman Spotlights insert sets (NBA and NIL variants). No SP row — Bowman inserts are generally common pulls with rarity expressed through parallels. Updated \`detect-sp-ssp.ts\` anchor override to use Base Chrome Refractor as anchor for all Bowman sets.`,
    tags: ["feature"],
    setId: 34,
  },
  {
    id: "130-bowman-basketball-odds",
    title: "2025-26 Topps Bowman Basketball — Pack Odds Added",
    date: "2026-04-20T23:30:00Z",
    summary: "Added full pack odds for 2025-26 Topps Bowman Basketball across Hobby, Jumbo, Breaker's Delight, Value, Mega, and Bulk box formats. 1,050 total odds entries.",
    description: `## 2025-26 Topps Bowman Basketball — Pack Odds Added

Added 1,050 pack odds entries across 6 box formats: Hobby (440), Jumbo (271), Breaker's Delight (67), Value (169), Mega (22), and Bulk (81). Covers base Chrome and paper parallels, Chrome Prospect parallels, all insert sets (Talent Tracker, Gen Next, Very Important Prospects, Bowman Verified, ROY Favorites, Hobby Stars, Young Kings, Rockstar Rookies, Greatness Loading), special inserts (Anime, Bowman GPK, Crystalized, Retrofractor, Etched-In Glass, Bowman Spotlights), and all autograph sets.`,
    tags: ["odds"],
    setId: 34,
  },
  {
    id: "129-midnight-ufc-2025-spssp",
    title: "2025 Topps Midnight UFC — SP/SSP Classifications Added",
    date: "2026-04-20T23:00:00Z",
    summary: "Added SP/SSP config for 2025 Topps Midnight UFC. Updated detection engine with per-set anchor overrides and limited parallel structure signal.",
    description: `## 2025 Topps Midnight UFC — SP/SSP Classifications Added

Added SP/SSP config: Greetings From and Night Vision classified as Short Print, Twilight and Dream Chasers classified as Super Short Print. Updated \`detect-sp-ssp.ts\` with per-set anchor key overrides (Midnight → Base Zodiac, Hoops → Base) and limited parallel structure detection signal that upgrades inserts with only /5 or 1/1 parallels to SSP.`,
    tags: ["feature"],
    setId: 8,
  },
  {
    id: "128-midnight-ufc-2025-odds",
    title: "2025 Topps Midnight UFC — Pack Odds Added",
    date: "2026-04-20T22:00:00Z",
    summary: "Added full hobby pack odds for 2025 Topps Midnight UFC including base parallels and all insert/autograph set odds.",
    description: `## 2025 Topps Midnight UFC — Pack Odds Added

Added 91 hobby pack odds entries covering base parallels (Zodiac, Morning, Twilight, Dusk, Moon Beam, Moonrise, Midnight, Daybreak, Black Light) and all insert sets (Nightfall, Lunar Tide, Constellations, The One and Only, Insomnia, Dream Chasers, Greetings From, Twilight, Night Vision) plus autograph sets (Rookie Relic Autographs, Relic Autographs, Stroke of Midnight Autographs, Glimmer Graphs, Horizon Signatures). Also added parallel tiers to all insert sets.`,
    tags: ["odds"],
    setId: 8,
  },
  {
    id: "127-midnight-ufc-2026",
    title: "2026 Topps Midnight UFC — Added",
    date: "2026-04-20T20:00:00Z",
    summary: "Full checklist seeded: 100 base cards, 9 insert sets, and 5 autograph sets including Rookie Relic Autographs, Fight Glove Relic Autographs, and Horizon Signatures. Releases May 22, 2026.",
    description: `## 2026 Topps Midnight UFC

Full checklist seeded with 178 athletes across 15 insert sets. Includes Base Set (100 cards), 9 insert sets (Night Watch, Zero Hour, Celestial Combos, Lunar Apex, Insomnia, Last One Standing, Neon Apex, Twilight, Cemented), and 5 autograph sets (Rookie Relic Autographs, Relic Autographs, Fight Glove Relic Autographs, Autograph Variation, Horizon Signatures). Releases May 22, 2026.`,
    tags: ["checklist"],
    setId: 835,
  },
  {
    id: "126-sp-ssp-global-rollout",
    title: "SP/SSP Classifications — Global Rollout",
    date: "2026-04-20T18:00:00Z",
    summary: "Added Short Print and Super Short Print classifications to the Break Hit Calculator for 9 sets across Football, Basketball, Baseball, Soccer, UFC, F1, and Olympics.",
    description: `## SP/SSP Classifications — Global Rollout

Added Short Print and Super Short Print classifications to the Break Hit Calculator for 9 sets: Chrome Football, Chrome F1, Chrome UFC, Pristine Baseball, Cosmic Chrome Basketball, Hoops Basketball, Midnight Basketball, UEFA Club Competitions, and U.S. Olympic Team Hopefuls. Classifications were generated using the automated detection engine and reviewed before publishing.`,
    tags: ["feature"],
  },
  {
    id: "125-sp-ssp-detection-engine",
    title: "SP/SSP Auto-Detection Engine — Phase 2",
    date: "2026-04-20T16:00:00Z",
    summary: "Added scripts/detect-sp-ssp.ts, an automated classification engine that analyzes insert sets across all sets using a ratio-based approach.",
    description: `## SP/SSP Auto-Detection Engine — Phase 2

Added \`scripts/detect-sp-ssp.ts\`, an automated classification engine that analyzes insert sets across all sets using a ratio-based approach. The script compares insert odds against each set's anchor parallel to suggest SP and Super Short Print classifications. Includes confidence scoring (high/medium/low), fuzzy name matching for odds key resolution, fallback anchor hierarchy for non-standard sets, and exclusion list for entertainment sets. Detected SP/SSP candidates across 10 sets spanning Football, Basketball, Baseball, Soccer, UFC, F1, and Olympics. Run after seeding any new set to generate suggested \`spSspConfig.ts\` entries for review.`,
    tags: ["feature"],
  },
  {
    id: "124-sp-ssp-config-system",
    title: "SP/SSP Classification System — Phase 1",
    date: "2026-04-20T12:00:00Z",
    summary: "Introduced a central SP/SSP config file that drives Short Print and Super Short Print rows in the Break Hit Calculator.",
    description: `## SP/SSP Classification System — Phase 1

Introduced a central SP/SSP config file (\`src/lib/spSspConfig.ts\`) that drives Short Print and Super Short Print rows in the Break Hit Calculator. Classifications are defined per set and reviewed before publishing. Entertainment and non-sport sets are automatically excluded. Currently configured for 2025 Topps Chrome Football with 6 SP insert sets (image variations, team camo, etch variations) and 8 SSP insert sets (Helix, Game Genies, Kaiju, Let's Go, Ultra Violet, Lightning Leaders, Fanatical, Shadow Etch).`,
    tags: ["feature"],
  },
  // ─── April 17, 2026 ──────────────────────────────────────────────────────
  {
    id: "123-chrome-football-superfractor-odds",
    title: "2025 Topps Chrome Football — Superfractor Odds Added",
    date: "2026-04-17T14:00:00Z",
    summary: "Added insert-specific Superfractor odds for Kaiju, Game Genies, Tecmo, Helix, Let's Go, Shadow Etch, and all autograph sets to the pack odds display.",
    description: `## 2025 Topps Chrome Football — Superfractor Odds Added

Added 30 insert-specific Superfractor (1/1) odds entries to the Hobby pack odds for 2025 Topps Chrome Football. Covers all SP/SSP inserts (Kaiju, Game Genies, Tecmo, Helix, Let's Go, Ultraviolet, Lightning Leaders, Shadow Etch), base/rookie variations, all autograph sets, and standard inserts. Superfractors now appear in their own visually distinct section in the pack odds table.`,
    tags: ["odds"],
    setId: 44,
  },
  {
    id: "122-hoops-basketball-image",
    title: "2025-26 Topps Hoops Basketball — Image Added",
    date: "2026-04-17T12:00:00Z",
    summary: "Added set image for 2025-26 Topps Hoops Basketball.",
    description: `## 2025-26 Topps Hoops Basketball — Image Added

Added set image for 2025-26 Topps Hoops Basketball.`,
    tags: ["feature"],
    setId: 834,
  },
  // ─── April 16, 2026 ──────────────────────────────────────────────────────
  {
    id: "121-hoops-basketball-2025-26",
    title: "2025-26 Topps Hoops Basketball — Full Checklist and Odds Added",
    date: "2026-04-16T12:00:00Z",
    summary: "Added 2025-26 Topps Hoops Basketball with complete checklist across all sub-categories including base set (300 cards), 8 autograph sets, and 14 insert sets. Full pack odds loaded for Hobby, Jumbo, Value, Hanger, and Fanatics box formats.",
    description: `## 2025-26 Topps Hoops Basketball

Complete checklist added with 338 athletes across 27 insert sets and 172 parallels. Includes Base Set (260 cards), Base Highlights (10), Base All-Stars (30), plus 8 autograph sets (Hoops Rookie Signatures, Hoops Signs, Hoops Rookie Duals, Hoops Rookie Triples, Hoops Rookie/Veteran Duals, Hoops 1989 Signatures, Hoops Rookie First Signs, Hoops Hyper Signatures) and 14 insert sets (Bounce House, Next Episode, Dunkumentory, Pay Attention, Hoopers, Finals Pursuit, Oasis, Joy, Checkmate, Hoopnotic, Hardwired, The Buzz, Net to Net, Jam-Packed, Block by Block, Boombastic). Full pack odds for Hobby, Jumbo, Value, Hanger, and Fanatics box formats.`,
    tags: ["checklist", "odds", "box-config"],
    setId: 834,
  },
  // ─── April 13, 2026 ──────────────────────────────────────────────────────
  // ─── April 15, 2026 ──────────────────────────────────────────────────────
  {
    id: "120-mobile-athlete-ui-refinements",
    title: "Athlete Page — Mobile UI Refinements",
    date: "2026-04-15T18:00:00Z",
    summary: "Relocated Leaderboard button to breadcrumb row on mobile, converted section pills to a proper sliding tab bar with active underline indicator, and updated Break Hit Calculator box format tabs with active purple fill state.",
    description: `## Athlete Page — Mobile UI Refinements

Relocated the Leaderboard button to sit inline on the breadcrumb row (left: back link, right: Leaderboard button) on mobile. Replaced the old pill-style section tabs with a proper full-width sliding tab bar — active tab shows bold text with a sliding purple underline indicator (CSS transform transition). Tapping a tab now switches visible content inline instead of anchor-scrolling. Break Hit Calculator box format tabs (Hobby/Jumbo/Value/etc.) now use a purple filled background with white text for the active state. Desktop layout unchanged.`,
    tags: ["feature"],
  },
  {
    id: "119-recompute-unique-cards",
    title: "Total Cards Recomputed",
    date: "2026-04-15T16:00:00Z",
    summary: "Recomputed Total Cards count for all 10,727 athletes to correctly include parallels. Added reusable recompute script.",
    description: `## Total Cards Recomputed

All athlete card counts have been recomputed to correctly include base cards plus all parallel tiers. The new \`scripts/recompute-unique-cards.ts\` script can be run after adding parallels to any set to ensure counts stay accurate. Cooper Flagg in Cosmic Chrome now shows 99 total cards (was 14), Cam Ward in Chrome Football shows 214.`,
    tags: ["feature"],
  },
  {
    id: "118-nfl-player-thumbnails",
    title: "NFL Player Thumbnails Added",
    date: "2026-04-15T14:00:00Z",
    summary: "NFL player headshots now display using the Sleeper CDN. 461 players matched by name across all NFL sets.",
    description: `## NFL Player Thumbnails

461 NFL player headshots now display on athlete pages and leaderboard sidebars using the Sleeper CDN. Images are matched by player name from the Sleeper API database of 10,000+ NFL players. Combined with existing NBA, UFC, MLB, and Disney character images, the majority of athletes across the site now have visual headshots.`,
    tags: ["feature"],
  },
  {
    id: "117-chrome-football-parallels-odds",
    title: "2025 Topps Chrome Football — Parallels and Odds Added",
    date: "2026-04-15T12:00:00Z",
    summary: "Added full parallel structure across all insert sets and complete pack odds across 14 box formats including Hobby, FDI, Jumbo, Breaker's Delight, Sapphire, Value, Mega, Hanger, and Fanatics for 2025 Topps Chrome Football.",
    description: `## 2025 Topps Chrome Football

355 parallels added across all insert sets and 421 pack odds entries across 14 box formats. Covers base parallels (Refractor, Wave, Lava, Geometric, Football Leather, X-Fractor, RayWave), all autograph sets (Chrome Autos, Rookies, Legends, Hall of Chrome, 1990 Topps, Chromographs, Future Stars, Dual, Rookie Patch), insert sets (1975 Topps, Power Players, Fortune 15, Legends of the Gridiron, etc.), and format exclusives (Sapphire Selections, Radiating Rookies, Helix, Game Genies, Kaiju, Let's Go, Tecmo, Urban Legends, Fanatical).`,
    tags: ["checklist", "odds"],
    setId: 44,
  },
  // ─── April 14, 2026 ──────────────────────────────────────────────────────
  {
    id: "116-disneyland-70th-image",
    title: "2025 Topps Disneyland 70th Anniversary — Image Added",
    date: "2026-04-14T12:00:00Z",
    summary: "Added set image for 2025 Topps Disneyland 70th Anniversary.",
    description: `Added sample set image for 2025 Topps Disneyland 70th Anniversary.`,
    tags: ["checklist"],
    setId: 50,
  },
  {
    id: "115-disney-neon-2026",
    title: "2026 Topps Disney Neon — Added",
    date: "2026-04-13T23:50:00Z",
    summary: "Full checklist seeded including 200 base cards, 10 autograph sets, and 15 insert sets with parallels, pack odds, box configuration, and set image. Releases April 10, 2026.",
    description: `## 2026 Topps Disney Neon

Complete checklist now available with 753 card appearances across 23 insert sets and 339 characters from 50+ Disney, Pixar, and Muppets properties. Includes Topps Neon Autographs (30 cards), Chrome Neon Etch Autographs (60 cards), Phineas and Ferb Auto Variations, A Goofy Movie 30th Anniversary Autos, Mickey Shorts Dual Autos, Triple Booklet Superfractors (all /1), Chrome Neon Etch (100 cards), Family First (35 dual cards), and Neon Villains. 273 pack odds entries across Hobby, Value, and Mega formats.`,
    tags: ["checklist", "box-config", "odds"],
    setId: 59,
  },
  {
    id: "114-batch-config-updates",
    title: "Box Configs and Release Dates — Batch Update",
    date: "2026-04-13T23:45:00Z",
    summary: "Added box configurations and/or release dates for 2025 Topps Royalty UFC, 2025 Topps Midnight UFC, 2025-26 Topps Midnight Basketball, 2026 Topps Heritage Baseball, 2026 Topps Series 1 Baseball, 2026 Topps Chrome U.S. Winter Olympic and Paralympic Hopefuls, and 2025 Bowman's Best Baseball.",
    description: `## Box Configs and Release Dates — Batch Update

- **2025 Topps Royalty UFC** — Feb 6, 2026. Hobby: 10 cards/pack, 1 pack/box, 5 autos, 3 memorabilia
- **2025 Topps Midnight UFC** — Aug 8, 2025. Hobby: 7 cards/pack, 1 pack/box, 3 autos
- **2025-26 Topps Midnight Basketball** — Jan 29, 2026. Hobby: 7 cards/pack, 1 pack/box, 3 autos
- **2026 Topps Heritage Baseball** — Mar 18, 2026
- **2026 Topps Series 1 Baseball** — Feb 11, 2026
- **2026 Topps Chrome U.S. Winter Olympic and Paralympic Hopefuls** — Jan 15, 2026. Hobby + Value Blaster
- **2025 Bowman's Best Baseball** — Mar 11, 2026`,
    tags: ["box-config"],
  },
  {
    id: "113-chrome-ufc-config",
    title: "2025 Topps Chrome UFC — Box Config Added",
    date: "2026-04-13T23:30:00Z",
    summary: "Added box configuration and release date (June 27, 2025) for 2025 Topps Chrome UFC across Hobby, Mega Box, and Value Blaster formats.",
    description: `## 2025 Topps Chrome UFC

Box configuration and release date now available. Releases June 27, 2025 across Hobby (12 packs, 2 autos, 4 numbered parallels, 20 total parallels), Mega (6 packs), and Value Blaster (6 packs).`,
    tags: ["box-config"],
    setId: 28,
  },
  {
    id: "112-chrome-premier-league-config",
    title: "2026 Topps Chrome Premier League — Box Config Added",
    date: "2026-04-13T23:00:00Z",
    summary: "Added box configuration and release date (February 5, 2026) for 2026 Topps Chrome Premier League across Hobby, Value Blaster, and Breaker's Delight formats.",
    description: `## 2026 Topps Chrome Premier League

Box configuration and release date now available. Releases February 5, 2026 across Hobby (20 packs, 1 auto, 10 inserts, 4 Prism Refractors, 6 base Refractors), Value Blaster (7 packs, 4 RayWave parallels), and Breaker's Delight (1 pack, 2 autos, 3 Geometric parallels).`,
    tags: ["box-config"],
    setId: 13,
  },
  {
    id: "111-ucc-2025-config-odds",
    title: "2025-26 Topps UEFA Club Competitions — Box Config and Odds Added",
    date: "2026-04-13T22:00:00Z",
    summary: "Added box configuration, release date (January 15, 2026), and full pack odds across Hobby, Value, Hanger, London Store, Carnaval, Japan Hobby, Japan Retail, and Spring Tin formats.",
    description: `## 2025-26 Topps UEFA Club Competitions

Box configuration and 621 pack odds entries now available across 8 formats: Hobby (24 packs, 1 auto/memorabilia), Value Blaster (7 packs), Hanger, London Store (Regency Chrome exclusives), Carnaval (Samba parallels), Japan Hobby (Sunflower parallels), Japan Retail (Diamond Plaid parallels), and Spring Tin (seasonal parallels). Releases January 15, 2026.`,
    tags: ["box-config", "odds"],
    setId: 36,
  },
  {
    id: "110-chrome-mls-mania-fix",
    title: "2025 Topps Chrome MLS — Mania Box Config Fixed",
    date: "2026-04-13T21:00:00Z",
    summary: "Fixed Mania box configuration to correctly display 4 autographs per box.",
    description: `## 2025 Topps Chrome MLS — Mania Fix

Updated the Mania box configuration to use the standard \`autos_per_box\` field so the Break Hit Calculator and box config display correctly show 4 autographs per box.`,
    tags: ["box-config"],
    setId: 6,
  },
  {
    id: "109-checklists-search",
    title: "Checklists Page Search",
    date: "2026-04-13T20:00:00Z",
    summary: "Added live search bar to the checklists page. Filter by name, sport, league, or tier. Works in combination with the sport filter tiles.",
    description: `## Checklists Page Search

A live search bar has been added to the /checklists page. Type to filter sets instantly by name, sport, league, or tier. The search works in combination with the sport filter tiles, so you can narrow results like "Basketball Chrome" or "UEFA Sapphire" in real time.`,
    tags: ["feature"],
  },
  {
    id: "108-seo-slug-urls",
    title: "SEO Slug URLs",
    date: "2026-04-13T19:00:00Z",
    summary: "All set and athlete pages now use descriptive slug-based URLs. Numeric ID URLs redirect to the canonical slug.",
    description: `## SEO Slug URLs

All set and athlete pages now use descriptive, SEO-friendly URLs. For example, /sets/2025-26-topps-finest-basketball instead of /sets/25. Old numeric ID URLs automatically redirect to the canonical slug URL. Internal links across the site have been updated to use slugs directly.`,
    tags: ["feature"],
  },
  {
    id: "107-chrome-mls-config",
    title: "2025 Topps Chrome MLS — Box Config Added",
    date: "2026-04-13T18:00:00Z",
    summary: "Added box configuration and release date (February 19, 2026) for 2025 Topps Chrome MLS across Hobby, Blaster, and Mania formats.",
    description: `## 2025 Topps Chrome MLS

Box configuration and release date now available. Releases February 19, 2026 across Hobby (21 packs, 2 autos), Blaster (7 packs, Mini Diamond and RayWave parallels), and Mania (1 pack, 4 encased autos, 6 Mania parallels).`,
    tags: ["box-config"],
    setId: 6,
  },
  {
    id: "106-midnight-ufc-config",
    title: "2024 Topps Midnight UFC — Box Config Added",
    date: "2026-04-13T17:00:00Z",
    summary: "Added box configuration and release date (May 15, 2024) for 2024 Topps Midnight UFC.",
    description: `## 2024 Topps Midnight UFC

Box configuration and release date now available. Hobby box contains 7 cards per pack, 1 pack per box, 12 boxes per case with 3 autographs, 3 inserts or parallels, and 1 base card per box.`,
    tags: ["box-config"],
    setId: 9,
  },
  {
    id: "105-finest-euro-2024",
    title: "2023 Topps Finest Road to UEFA EURO 2024 — Added",
    date: "2026-04-13T16:00:00Z",
    summary: "Full checklist seeded including 100 base cards, 8 autograph sets, and 7 insert sets with parallels, odds, and box configuration.",
    description: `## 2023 Topps Finest Road to UEFA EURO 2024

Complete checklist now available with 240 card appearances across 14 insert sets, 125 players, box configuration, and 76 pack odds entries. Includes Base Autographs, Euro Masters Autographs, Finest Dual Autographs, Prized Footballers Autographs, and Prized Footballers Fusion Variations.`,
    tags: ["checklist", "box-config", "odds"],
    setId: 297,
  },
  {
    id: "104-pristine-euro-2024",
    title: "2023 Topps Pristine Road to Euro 2024 — Added",
    date: "2026-04-13T15:00:00Z",
    summary: "Full checklist seeded including 200 base cards, 9 autograph sets, and 8 insert sets with parallels, odds, and box configuration.",
    description: `## 2023 Topps Pristine Road to Euro 2024

Complete checklist now available with 411 card appearances across 15 insert sets, 235 players, box configuration, and pack odds. Includes Pristine Autographs (64 cards), Pristine Pair Dual Autographs, Pristine Borders Autographs, and Pristine Prodigies Autographs.`,
    tags: ["checklist", "box-config", "odds"],
    setId: 833,
  },
  {
    id: "103-bowman-basketball-parallels",
    title: "2025-26 Topps Bowman Basketball — Parallels Added",
    date: "2026-04-13T14:00:00Z",
    summary: "Added full parallel structure across all insert sets including Base, Chrome, Prospects, Chrome Prospects, autograph sets, and all insert sets.",
    description: `## 2025-26 Topps Bowman Basketball — Parallels

382 parallels added across 31 insert sets covering Base Set, Base Chrome Variation, Base Prospects, Chrome Prospects, Chrome Prospect Autographs, Chrome Autographs, Retrofractor Autographs, and all insert sets including Talent Tracker, Gen Next, Bowman Spotlights, Crystallized, Anime, and GPK.`,
    tags: ["checklist"],
    setId: 34,
  },
  {
    id: "102-bowman-basketball-config",
    title: "2025-26 Topps Bowman Basketball — Box Config Added",
    date: "2026-04-13T13:00:00Z",
    summary: "Added box configuration and release date (April 22, 2026) across Hobby, Jumbo, Mega, Value, and Breaker's Delight formats.",
    description: `## 2025-26 Topps Bowman Basketball — Box Config

Box configuration and release date now available. Releases April 22, 2026 across five formats: Hobby (20 packs, 2 autos), Jumbo (12 packs, 4 autos), Mega (6 packs, 11 Mojo parallels), Value (6 packs, 4 inserts), and Breaker's Delight (1 pack, 3 autos, Geometric exclusives).`,
    tags: ["box-config"],
    setId: 34,
  },
  {
    id: "101-set-catalogue-expanded",
    title: "Set Catalogue Expanded",
    date: "2026-04-13T12:00:00Z",
    summary: "Added 780+ set reference entries spanning 2018 through 2026 across Baseball, Basketball, Football, Soccer, Wrestling, MMA, Racing, and Entertainment.",
    description: `## Set Catalogue Expanded

Added 780+ set reference entries spanning 2018 through 2026 across all major sports and entertainment categories. Sets without full checklists appear as reference entries on the sets page, giving collectors a comprehensive view of the Topps product landscape.

- **Baseball**: Series 1/2, Chrome, Bowman, Heritage, Finest, Dynasty, Transcendent, and more
- **Basketball**: Chrome, Bowman, Finest, Midnight, Cosmic Chrome
- **Football**: Chrome, Bowman University Chrome, Inception, Finest
- **Soccer**: UEFA Chrome, Bundesliga, MLS, Premier League, Merlin, Museum Collection
- **Wrestling**: WWE Chrome, Heritage, Finest, Transcendent
- **MMA**: UFC Chrome, Midnight, Knockout, Museum
- **Racing**: Formula 1 Chrome, Dynasty, Finest
- **Entertainment**: Star Wars, Disney, Marvel, Garbage Pail Kids across Chrome, Sapphire, and Standard tiers`,
    tags: ["checklist"],
  },
  // ─── April 12, 2026 ──────────────────────────────────────────────────────
  {
    id: "100-bowman-basketball-2025-config",
    title: "2025-26 Topps Bowman Basketball",
    date: "2026-04-12T12:00:00Z",
    summary: "Box configuration, release date, and 382 parallels added for 2025-26 Topps Bowman Basketball. Releases April 22, 2026 across Hobby, Jumbo, Mega, Value, and Breaker's Delight formats.",
    description: `## 2025-26 Topps Bowman Basketball

Box configuration and release date now available. Releases April 22, 2026.

- **Hobby**: 8 cards/pack, 20 packs/box, 12 boxes/case. 1 NBA auto + 1 NCAA auto, 12 inserts, 1 Mini-Diamond Chrome Refractor, 6 additional base parallels per box
- **Jumbo**: 24 cards/pack, 12 packs/box, 8 boxes/case. 2 NBA autos + 2 NCAA autos, 18 inserts, 12 base parallels per box
- **Mega**: 7 cards/pack, 6 packs/box, 20 boxes/case. 11 Mojo parallels, 1 insert, 1 Mega Rookies/Prospects insert per box
- **Value**: 10 cards/pack, 6 packs/box, 40 boxes/case. 4 inserts per box
- **Breaker's Delight**: 10 cards/pack, 1 pack/box, 6 boxes/case. 2 NBA autos + 1 NCAA auto, 3 Geometric Chrome cards per box
- **382 parallels** added across 31 insert sets including Base, Chrome, Prospects, Chrome Prospects, and all autograph and insert sets`,
    tags: ["checklist", "box-config"],
    setId: 34,
  },
  // ─── April 11, 2026 ──────────────────────────────────────────────────────
  {
    id: "099-box-break-simulator",
    title: "Box Break Simulator",
    date: "2026-04-11T16:00:00Z",
    summary: "Run 10,000 simulated breaks for any set. See realistic outcome distributions, top athletes by auto frequency, and a randomly generated pull list.",
    description: `## Box Break Simulator

A new Monte Carlo simulation tool is now available at [/resources/break-simulator](/resources/break-simulator). Select any set with pack odds and box configuration, choose a box type and count, and run 10,000 simulated breaks.

- **Summary cards** showing typical, best (top 10%), and worst (bottom 10%) break outcomes
- **Distribution charts** for autographs and numbered parallels across all simulated breaks
- **Top auto athletes** ranked by frequency across 10,000 trials
- **One simulated break** showing a realistic pull list with re-simulate capability
- Linked from every athlete page's Break Hit Calculator via "Run a simulation"`,
    tags: ["feature"],
  },
  {
    id: "098-chrome-f1-2025",
    title: "New Set: 2025 Topps Chrome Formula 1",
    date: "2026-04-11T14:00:00Z",
    summary: "Box configuration and pack odds added for 2025 Topps Chrome Formula 1 with 314 odds entries across 5 box types: Hobby, Sapphire, Value, Logofractor, and Diamond Anniversary.",
    description: `## 2025 Topps Chrome Formula 1

Box configuration and full pack odds now available across five formats.

- **Hobby Box**: 4 cards per pack, 8 packs per box, 10 boxes per case, 4 parallels or short prints per box
- **Pack Odds** across Hobby (121 entries), Sapphire (45 entries), Value (91 entries), Logofractor (42 entries), and Diamond Anniversary (9 entries)
- **Base parallels**: Refractor, Checker Flag, B&W Lazer, Teal through Superfractor with format-exclusive variants (RayWave for Value, Logofractor parallels, Sapphire parallels, Mini Diamond for Diamond Anniversary)
- **Insert Sets**: 1975 Speed Wheels, Ace of Trades, F1 Chrome Diamond Drives, Floor It, Helmet Collection, Speed Demons, Futuro, Helix, Neon Nations, The Chain, The Grid, Ultrasonic, Vegas At Night, The Grail, Four & More, Top Speed
- **Autograph Sets**: Chrome Autographs, 1975 Speed Wheel Signatures, Circuit Masters Signatures, Futuro Chrome Autographs, On-Card Chrome Autographs, F1 Debut Patch Autographs
- **Relic Sets**: F1/F2/F3 Diamond Anniversary Base Relic Cards
- **Special**: F175 Anniversary Logo insert`,
    tags: ["box-config", "odds"],
    setId: 51,
  },
  {
    id: "097-disneyland-70th-2025",
    title: "New Set: 2025 Topps Disneyland 70th Anniversary",
    date: "2026-04-11T12:00:00Z",
    summary: "Full checklist added for 2025 Topps Disneyland 70th Anniversary with 498 cards across 23 insert sets, 480 unique subjects, and pack odds for Hobby, Value, and Disneyland Exclusive formats.",
    description: `## 2025 Topps Disneyland 70th Anniversary

Complete checklist now available with box configurations and pack odds across three formats.

- **150 Base Cards** across four subsets: Then And Now (82), Timeline (17), Snack Time (18), and Concept Art (33) with Rainbow Foil, Green /199, Aqua Electric Dots /150, Blue /99, 70th Anniversary /70, Gold /50, Orange /25, Black /10, Red /5, and Foilfractor /1
- **Attraction Autographs** (19 cards) featuring voice actors including Bret Iwan (Mickey Mouse), Tim Allen (Buzz Lightyear), and Margaret Kerry (Tinker Bell)
- **1955 Topps Disneyland Icons Autographs** (18 cards) with the same voice actor roster in retro design
- **Enchanted Relics** (56 cards) featuring authentic Disney memorabilia including Disney Dollars, vintage tickets, cast member costumes, and park banners
- **Chrome Insert Sets**: 1977 Star Tours (/87), Eighth Wonder (/55), Tomorrowland Cosmic (/77), It's A Small World, A Pirate's Life, Entrance To Magic, Welcome Foolish Mortals, Greetings From The Tiki Room
- **Additional Inserts**: 1954 Disneyland On Wheels, 1955 Disneyland Icons, From Silver Screen To Main Street, Posters, The Lands, Character Nametags (/70)
- **Sketch Cards** (77 artists), Collector's Pin Relic Redemption
- **Pack odds** across Hobby (91 entries), Value (87 entries), and Disneyland Exclusive (104 entries)`,
    tags: ["checklist", "box-config", "odds"],
    setId: 50,
  },
  // ─── April 10, 2026 ──────────────────────────────────────────────────────
  {
    id: "096-chrome-wwe-2026-odds",
    title: "Pack Odds Added: 2026 Topps Chrome WWE",
    date: "2026-04-10T12:00:00Z",
    summary: "Pack odds added for 2026 Topps Chrome WWE with 985 odds entries across 7 box types: Breaker's Delight, Hobby, Logofractor, Mega, Sapphire, Value, and First Day Issue.",
    description: `## 2026 Topps Chrome WWE — Pack Odds

Pack odds now available across all 7 box formats, covering 985 total entries:

- **Breaker's Delight** (7150): Base Geometric and standard parallels, Scope/Viral Shock/Women's Division Geometric variants, all autograph sets with Geometric parallels, GPK, Buybacks, Hidden Gems (Citrine, Alexandrite, Painite)
- **Hobby** (7151): Full base parallel breakdown (Refractor through Superfractor), Prism/Negative/Sonar/Steel Cage/FrozenFractor exclusives, Alternate Persona & Iconic Imprints Image Variations, all insert sets (Scope, Viral Shock, Women's Division, Austin 3:16, Rock Diamond Legacy, Platinum Punk, Family Tree, Embedded), House of Cards, Feel The Pop!, all autograph tiers, Buyback parallels (X-Fractor through Purple)
- **Logofractor** (7152): WWE Logofractor base and parallels (Green through Rose Gold), Wrestlemania Recall/Eras of Excellence/Focus Reel Logofractor variants, Logofractor Autographs
- **Mega Box**: X-Fractor and Mini Diamond base exclusives, Wrestlemania Recall/Eras of Excellence/Focus Reel with full Refractor parallels, all autograph sets
- **Sapphire** (7156): Sapphire base parallels (Yellow through Padparadscha), Sapphire Selections, Infinite insert, Sapphire autograph variants across all brand/premium sets
- **Value Box**: Diamond Plate and RayWave base exclusives, retail insert sets with Refractor parallels, all autograph sets
- **First Day Issue** (7435): FDI Refractor exclusive, Hobby-style parallels, full insert and autograph coverage including FDI-exclusive autos`,
    tags: ["odds"],
    setId: 48,
  },
  // ─── April 9, 2026 ───────────────────────────────────────────────────────
  {
    id: "095-pristine-baseball-2025",
    title: "New Set: 2025 Topps Pristine Baseball",
    date: "2026-04-09T14:00:00Z",
    summary: "Full checklist added for 2025 Topps Pristine Baseball with 300 base cards, 18 insert sets, 339 players, and 90 pack odds entries.",
    description: `## 2025 Topps Pristine Baseball

Complete checklist now available with Hobby box configuration and full pack odds.

- **300 Base Cards** (250 unique players + 50 image variations) with 20 parallel variations including Pristine and standard Refractor lines from Aqua /199 through Pristine Black Refractor /1 and Superfractor /1
- **Pristine Autographs** (96 cards) with 9 parallels from Green Pristine /150 to Black Pristine /1
- **Pristine Pair Autographs** (6 dual-signed cards) featuring iconic pairings like McGwire/Pujols, Holliday/Henderson, and Crews/Wood
- **Plated and Polished Autographs** (20 cards), **Personal Endorsements Autographs** (32 cards), and **Italics Autographs** (15 cards)
- **Auto Relics**: Popular Demand (35 cards), Pristine Pieces (58 cards), All-Star Game Pristine Pieces (27 cards, all /1), and Rookie Jumbo (19 cards, all /25)
- **Insert Sets**: Perseverance (25), Plated & Polished (40), Precisionaries (35), Pearlescent (25), Amped (25), Prowlers (15), Monogram (30), Let's Go (5)
- **90 pack odds entries** covering all base parallels, insert sets, autographs, and auto relics`,
    tags: ["checklist", "box-config", "odds"],
    setId: 49,
  },
  {
    id: "094-chrome-wwe-2026",
    title: "New Set: 2026 Topps Chrome WWE",
    date: "2026-04-09T12:00:00Z",
    summary: "Full checklist added for 2026 Topps Chrome WWE with 201 base cards, 53 insert sets, and 269 wrestlers.",
    description: `## 2026 Topps Chrome WWE

Complete checklist now available with box configurations for Hobby, First Day Issue, Value, Mega, and Breaker's Delight formats.

- **201 Base Cards** across Base I (100), Base II (100), and Base Tier III (1) with 44 parallel variations including Refractor, Diamond Plate, Geometric, X-Fractor, Mini Diamond, RayWave, and FrozenFractor exclusives
- **25 Alternate Personas** and **75 Iconic Imprints** base subsets (Hobby Exclusive, Superfractor /1 only)
- **Chrome Autographs** (91 cards) plus FDI Exclusives and Tier III, with Red/Blue/NXT Brand Autographs (92 cards combined)
- **Premium Autographs**: Marks of Champions, Legendary Chrome, Main Event, 1986 Topps, Hall of Fame, and Future Stars
- **Hobby Exclusive Autographs**: Iconic Imprint Autos (/10), Alternate Personas Autos (/10), Dual Autos, Best In The World, 3D Dual, The People's Champ, Anniversary sets (Austin, Dudley Boyz, CM Punk, Rock, NWO, Lita, Trish), Beast Incarnate, Say His Name
- **Main Roster Debut Patch Autographs** (all /1): Giulia, JC Mateo, Roxanne Perez, Sol Ruca, Stephanie Vaquer
- **Insert Sets**: Scope, Viral Shock, Women's Division, Austin 3:16, Rock Diamond Legacy, Platinum Punk, Family Tree, Embedded, Wrestlemania Recall, Eras of Excellence, Focus Reel, Signalz, Gamut, House of Cards, Helix, Let's Go, Feel The Pop!, GPK, and 2025 Chrome Buybacks`,
    tags: ["checklist", "box-config"],
    setId: 48,
  },
  // ─── April 6, 2026 ───────────────────────────────────────────────────────
  {
    id: "093-midnight-basketball-2025-odds",
    title: "Pack Odds Added: 2025-26 Topps Midnight Basketball",
    date: "2026-04-06T14:00:00Z",
    summary: "Pack odds added for 2025-26 Topps Midnight Basketball with 219 odds entries across base parallels, rookie autographs, veteran autographs, inserts, and memorabilia.",
    description: `## 2025-26 Topps Midnight Basketball — Pack Odds

Pack odds now available for the Hobby box format, covering 219 entries including:

- **Base parallels**: Zodiac (1:2), Morning (1:4), Twilight (1:6), Dusk (1:8), through Black Light (1:549)
- **Rookie Autographs**: Rookie Jersey Autographs (1:5), Rookie Horizon Signatures (1:5), Stroke of Midnight Autographs Rookies (1:8), Midnight Sun Signatures Rookies (1:9) — each with full parallel breakdowns through Black Light
- **Rookie Memorabilia**: Dark Marks Rookies (1:23), Dark Matter Autographs Rookies (1:21), Midnight Oil Marks Rookies (1:54)
- **Veteran Autographs**: Stroke of Midnight Autographs (1:4), Dark Matter Autographs (1:17), Midnight Sun Signatures (1:27), Stroke of Midnight Autographs II
- **Veteran Memorabilia**: Dark Marks (1:9), Midnight Oil Marks (1:15)
- **4 Insert Sets**: Night Owls (1:8), Insomnia (1:8), Moonfall (1:7), Daydreamers (1:10) — each with full parallel breakdowns
- **Short Prints**: Nightshade (1:28), Dreamland (1:28), Night Vision (1:33), Twilight (1:54)`,
    tags: ["odds"],
    setId: 24,
  },
  {
    id: "092-chrome-mcdonalds-basketball-2025-odds",
    title: "Pack Odds Added: 2025 Topps Chrome McDonald's All-American Basketball",
    date: "2026-04-06T12:00:00Z",
    summary: "Pack odds added for 2025 Topps Chrome McDonald's All-American Basketball with 73 odds entries across base parallels, inserts, autographs, and relics.",
    description: `## 2025 Topps Chrome McDonald's All-American Basketball — Pack Odds

Pack odds now available for the Hobby box format, covering 73 entries including:

- **Base parallels**: Refractor (1:1), McFlurry (1:1), Aqua Wave (1:4), Purple (1:5), Red Lava (1:6), Gold (1:15), Tie-Dye (1:30), Orange (1:50), Black (1:75), Red (1:150), Black Wave (1:340), Red Wave (1:678), Superfractor (1:746)
- **4 Insert Sets**: High Rises (1:3), Top Recruits (1:3), Prospect Paths (1:5), Hype to Legacy (1:9) — each with Refractor, Gold, Tie-Dye, Red, and SuperFractor parallels
- **BillBoard Ink Autographs**: Refractor (1:9) through SuperFractor (1:1904)
- **Event Autographs** (1:6), **Golden Patch Autographs**, and **Legends Autographs** with full parallel breakdowns
- **Winning Tags Autographs**: Refractor (1:9) through SuperFractor (1:1904)
- **All-American Drip** insert (1:48)`,
    tags: ["odds"],
    setId: 39,
  },
  // ─── April 5, 2026 ───────────────────────────────────────────────────────
  {
    id: "091-royalty-ufc-2024",
    title: "New Set: 2024 Topps Royalty UFC",
    date: "2026-04-05T12:00:00Z",
    summary: "Full checklist added for 2024 Topps Royalty UFC with 100 base cards, 27 insert sets, and 213 fighters.",
    description: `## 2024 Topps Royalty UFC

Complete checklist now available with 100 base cards, 27 insert and autograph sets, and 213 fighters from across the UFC roster.

Highlights include:
- **Base Set** (100 cards) with 7 parallel levels: /99, Purple /35, Blue /25, Red /15, Gold /10, Green /5, Platinum /1
- **17 Autograph Sets** including UFC Honors Autographs (/25), Dual Autographs (21 pairings), Triple Autographs (5 trios), and Dual Fighter Relic Autograph Books (8 cards)
- **Regalia Relic Signatures** (61 cards), **Pursuit of Greatness Signatures** (35 cards), **Royalty Relic Signatures** (35 cards), and **Superior Signatures** (34 cards)
- **5 Memorabilia/Relic Sets**: Regalia Relics (74 cards), Star Relics (50 cards), Relic Jewels (30 cards), Rookie Jumbo Relics (26 cards), and Prodigious Pairings (20 dual-fighter cards)
- **4 Insert Sets**: Royal Decree (28), The Coronation (14), The Time Is Now (12), Liquid Silver (10)
- Notable fighters include Conor McGregor, Islam Makhachev, Alex Pereira, Sean O'Malley, Khabib Nurmagomedov, Jon Jones, and many more`,
    tags: ["checklist", "odds", "box-config"],
    setId: 47,
  },
  // ─── April 3, 2026 ───────────────────────────────────────────────────────
  {
    id: "090-chrome-deadpool-2025",
    title: "New Set: 2025 Topps Chrome Deadpool",
    date: "2026-04-03T22:00:00Z",
    summary: "Full checklist added for 2025 Topps Chrome Deadpool with 100 base cards across 3 subsets, 22 insert sets, and 131 characters.",
    description: `## 2025 Topps Chrome Deadpool

Complete checklist now available with 100 base cards, 22 insert and autograph sets, and 131 characters from the Deadpool and Wolverine universe.

Highlights include:
- **Base Set** split across Comic Accurate (20), Characters (26), and Multiverse And More (54) with 24 parallel styles
- **Chrome Autographs** (26 cards) signed by cast members including Ryan Reynolds, Hugh Jackman, Emma Corrin, and Henry Cavill
- **Best Bubs Autographs** (13 cards) and **Chrome Dual Autographs** (9 cards)
- **On-Card Dual Inscription Booklet** featuring Wolverine and Deadpool signed by Hugh Jackman and Ryan Reynolds
- **Marvel Comic Book Artist Autographs** (6 cards) featuring Carlo Barberi, Ed McGuinness, Mark Brooks, and more
- **Insert sets**: Comic Book Gold (30), Cover Stars (30), Well You Got Nothing To Say Mouth (10), Future Stars (10), The Void (10), Deadpool Icons (10), and more`,
    tags: ["checklist"],
    setId: 46,
  },
  {
    id: "089-stadium-club-baseball-2025",
    title: "New Set: 2025 Topps Stadium Club Baseball",
    date: "2026-04-03T20:00:00Z",
    summary: "Full checklist added for 2025 Topps Stadium Club Baseball with 200 base cards, 8 autograph sets, 5 insert sets, and 345 players.",
    description: `## 2025 Topps Stadium Club Baseball

Complete checklist now available with 200 base cards, 14 insert and autograph sets, and 345 players.

Highlights include:
- **Base Set** (200 cards) with 15 parallel styles including Sepia, Rainbow Foilboard, and Photographer's Proof
- **Base Autographs** (161 cards) and **Chrome Autographs** (73 cards) covering legends and current stars
- **Savage Sluggers Autographs** (18 cards), **Goin' Yard Autographs** (16 cards), **Abstract Autographs** (14 cards), and **Concentration Autographs** (12 cards)
- **In Case Of Emergency Autographs** (17 cards) and **Dual Autographs** (9 cards) pairing legends with current stars
- **Insert sets**: Beam Team (20 cards), Savage Sluggers (25), Concentration (25), Yours For The Taking (25), In Case Of Emergency (25)
- Notable players include Shohei Ohtani, Aaron Judge, Roki Sasaki, Bobby Witt Jr., Juan Soto, Derek Jeter, and many more`,
    tags: ["checklist"],
    setId: 45,
  },
  {
    id: "088-chrome-uefa-2526-boxconfig-release",
    title: "Box Config & Release Date: Chrome UEFA Club Competitions",
    date: "2026-04-03T18:00:00Z",
    summary: "Updated box configuration and release date (May 7, 2026) for 2025-26 Topps Chrome UEFA Club Competitions across 6 box types.",
    description: `## Box Config & Release Date for 2025-26 Topps Chrome UEFA Club Competitions

Release date set to **May 7, 2026**.

Updated box configuration now available for 6 box types:

- **Hobby** — 20 packs/box, 12 boxes/case, 1 auto/box. 1 Road to Glory auto per case guaranteed. 2x Grail Chase.
- **First Day Issue** — 4 cards/pack, 20 packs/box, 12 boxes/case, 1 auto/box, 2 FDI exclusive parallels/box
- **Breaker's Delight** — 1 pack/box, 6 boxes/case, 2 autos/box. 1 Global Attraction auto per case guaranteed.
- **Jumbo** — 12 packs/box, 8 boxes/case, 3 autos/box
- **Logofractor** — 7 packs/box, 20 boxes/case
- **Sapphire** — 8 packs/box, 10 boxes/case, 1 auto/box`,
    tags: ["box-config"],
    setId: 43,
  },
  {
    id: "087-chrome-football-2025",
    title: "New Set: 2025 Topps Chrome Football",
    date: "2026-04-03T12:00:00Z",
    summary: "Full checklist added for 2025 Topps Chrome Football — 400 base cards, 39 insert sets, and over 540 players.",
    description: `## 2025 Topps Chrome Football

Complete checklist now available with 400 base cards, 39 insert and autograph sets, and 547 players.

Highlights include:
- **Base Set** (400 cards) with 100 rookies and 6 variation sets (Camo, Lightboard Logo, Chrome Etch, Image Variation, and more)
- **16 insert sets** including Future Stars, 1975 Topps, Power Players, Legends of the Gridiron, Fortune 15, Helix, Shadow Etch, Kaiju, and more
- **9 autograph sets** including Base Cards Autograph Variation (70 cards), Rookies Autograph Variation (94 cards), Dual Autographs, Chromographs, Chrome Legends Autographs, and Hall of Chrome Autographs
- **3 relic sets** and **2 autograph relic sets** including Topps Chrome Rookie Patch Autographs and Rookie Premiere Patch Autographs (98 cards)
- **Legends** including Tom Brady, Peyton Manning, Barry Sanders, Jerry Rice, Walter Payton, Ray Lewis, and many more`,
    tags: ["checklist"],
    setId: 44,
  },
  // ─── April 2, 2026 ───────────────────────────────────────────────────────
  {
    id: "086-chrome-uefa-2526-odds",
    title: "Pack Odds & Box Config: Chrome UEFA Club Competitions",
    date: "2026-04-02T18:00:00Z",
    summary: "Full pack odds added for 2025-26 Topps Chrome UEFA Club Competitions across 11 box types: Hobby, Jumbo, Value, Breaker's Delight, Hanger, Sapphire, Mega, First Day Issue, Logofractor, Hongbao, and FFNYC.",
    description: `## Pack Odds for 2025-26 Topps Chrome UEFA Club Competitions

Complete pack odds now available across 11 box types with over 1,200 individual odds entries:

- **Hobby** — 204 entries
- **Jumbo** — 199 entries
- **Value** — 150 entries
- **Breaker's Delight** — 123 entries
- **Hanger** — 100 entries
- **Sapphire** — 37 entries
- **Mega** — 135 entries
- **First Day Issue** — 99 entries
- **Logofractor** — 60 entries
- **Hongbao** — 19 entries
- **FFNYC** — 102 entries

Box configuration added for all 8 purchasable formats. The Break Hit Calculator and Pack Odds page now support all formats.`,
    tags: ["odds", "box-config"],
    setId: 43,
  },
  {
    id: "085-chrome-uefa-2526",
    title: "New Set: 2025-26 Topps Chrome UEFA Club Competitions",
    date: "2026-04-02T12:00:00Z",
    summary: "Full checklist added for 2025-26 Topps Chrome UEFA Club Competitions — 200 base cards, 36 insert sets, and over 350 players.",
    description: `## 2025-26 Topps Chrome UEFA Club Competitions

Complete checklist now available with 200 base cards, 36 insert and autograph sets, and over 350 players spanning UEFA Champions League, Europa League, and Conference League clubs.

Highlights include:
- **Base Set** (200 cards) with a Future Stars subset
- **19 insert sets** including Wonderkids, Shadow Etch, Budapest at Night, Helix, Chrome Anime, and more
- **17 autograph sets** including Chrome Autographs (109 cards), Chrome Legends Autographs (67 cards), Road to Glory Autographs (63 cards), and multi-player cards (Dual, Triple, Quad, and Piece of Club History book cards)
- **UCL Final Performers** featuring Linkin Park members
- **Legends** including Messi, Ronaldinho, Zidane, Beckham, Maldini, and many more`,
    tags: ["checklist"],
    setId: 43,
  },
  // ─── April 1, 2026 ───────────────────────────────────────────────────────
  {
    id: "084-topps-basketball-2526-retail-odds",
    title: "Full Retail Pack Odds: 2025-26 Topps Basketball",
    date: "2026-04-01T12:00:00Z",
    summary: "Break Hit Calculator for 2025-26 Topps Basketball now includes pack odds for all six box types: Hobby, Jumbo, Value, Mega, Fat Pack, and Hanger.",
    description: `## Full Multi-Format Pack Odds

The Break Hit Calculator for 2025-26 Topps Basketball has been updated with complete pack odds across all six box types:

- **Hobby** — 12 cards/pack, 20 packs/box
- **Jumbo** — 40 cards/pack, 10 packs/box
- **Value** — 12 cards/pack, 12 packs/box
- **Mega** — 14 cards/pack, 16 packs/box
- **Fat Pack** — 26 cards/pack, 12 packs/box
- **Hanger** — 40 cards/pack, 1 pack/box

Each box type has its own exclusive insert sets and parallel families. Retail formats (Value, Mega, Fat Pack, Hanger) feature Holo Foil and Diamante parallels, along with retail-exclusive insert sets like 8 Bit Ballers, Generation Now, Power Players, and Clutch City Prospects. Hobby and Jumbo formats carry Rainbow parallels, plus insert sets like The Daily Dribble, New School, Levitation, and more.

All autograph and relic insert sets (Flagship Real One Autographs, 1980-81 Topps Basketball Autographs, Topps Notch Signatures, New Applicants Autographs, Signed and Sealed, Franchise Fabrics, Swish and Stitch Relics, Woven Wonders Relics) now have per-format odds across all six box types.`,
    tags: ["odds", "box-config"],
    setId: 31,
  },
  // ─── March 31, 2026 ──────────────────────────────────────────────────────
  {
    id: "083-finest-pl-production-run",
    title: "Break Hit Calculator: Production Run Accuracy for 2026 Topps Finest Premier League",
    date: "2026-03-31T19:00:00Z",
    summary: "Break Hit Calculator now uses total production run data for more accurate numbered parallel odds on 2026 Topps Finest Premier League.",
    description: `## Production Run Accuracy

The Break Hit Calculator for 2026 Topps Finest Premier League now uses the known total production run to compute exact odds for numbered parallels, replacing the estimate-based approach for cards with known print runs.`,
    tags: ["odds"],
    setId: 33,
  },
  {
    id: "082-cosmic-chrome-production-run",
    title: "Break Hit Calculator: Production Run Accuracy for 2025-26 Topps Cosmic Chrome Basketball",
    date: "2026-03-31T18:00:00Z",
    summary: "Break Hit Calculator now uses total production run data for more accurate numbered parallel odds on 2025-26 Topps Cosmic Chrome Basketball.",
    description: `## Production Run Accuracy

The Break Hit Calculator for 2025-26 Topps Cosmic Chrome Basketball now uses the known total production run (79,440 boxes / 1,588,800 packs) to compute exact odds for numbered parallels.

For cards with known print runs, the calculator now uses the formula:

> per-pack probability = (player copies × print run) / total packs produced

This replaces the estimate-based approach for numbered cards, giving exact odds when production data is available.`,
    tags: ["odds"],
    setId: 35,
  },
  {
    id: "081-cactus-jack-basketball-2526-release-date",
    title: "Release Date: 2025-26 Topps Chrome Cactus Jack Basketball",
    date: "2026-03-31T12:00:00Z",
    summary: "Release date set to February 13, 2026 for 2025-26 Topps Chrome Cactus Jack Basketball.",
    description: `## Release Date: 2025-26 Topps Chrome Cactus Jack Basketball

Release date set to **February 13, 2026**.`,
    tags: ["checklist"],
    setId: 23,
  },
  {
    id: "080-cosmic-chrome-basketball-2526-box-config",
    title: "Box Config & Release Date: 2025-26 Topps Cosmic Chrome Basketball",
    date: "2026-03-31T12:00:00Z",
    summary: "Box configuration and April 29 release date added for 2025-26 Topps Cosmic Chrome Basketball.",
    description: `## Box Config: 2025-26 Topps Cosmic Chrome Basketball

Release date set to **April 29, 2026**.

Two box formats configured:

- **Hobby** — 4 cards/pack, 20 packs/box (mirroring First Day Issue config until hobby config is confirmed)
- **First Day Issue** — 4 cards/pack, 20 packs/box

Break Hit Calculator is now fully active with pack odds and box configuration.`,
    tags: ["box-config"],
    setId: 35,
  },
  // ─── March 30, 2026 ──────────────────────────────────────────────────────
  {
    id: "079-cosmic-chrome-basketball-2526-odds",
    title: "Pack Odds Added: 2025-26 Topps Cosmic Chrome Basketball",
    date: "2026-03-30T12:00:00Z",
    summary: "Pack odds are now live for 2025-26 Topps Cosmic Chrome Basketball with 126 entries across all insert sets and parallels.",
    description: `## Pack Odds: 2025-26 Topps Cosmic Chrome Basketball

126 pack odds entries covering:

- **Base cards** — 15 parallel tiers (Refractor through SuperFractor, plus White Hole, FDI 1, and Lunar)
- **Galaxy Greats** — base + 10 refractor parallels
- **Extraterrestrial Talent** — base + 10 refractor parallels
- **Propulsion** — base + 10 refractor parallels
- **Space Walk** — base + 10 refractor parallels
- **Case hits:** StarFractor (1:609), Re-Entry (1:871), Geocentric (1:1109), First Light (1:1109), each with 4 parallels
- **Hyper Nova** (1:201) and **Cosmic Dust** (1:793)
- **Planetary Pursuit** — 10-tier system (Sun through Pluto)
- **6 autograph sets:** Cosmic Chrome Autograph Variation, Singularity Signatures, Alien Autographs, Electro-Static Signatures, First Flight Signatures, and Cosmic Chrome Autograph Variation II — each with up to 5 refractor parallels

Break Hit Calculator is now active for all Cosmic Chrome Basketball player pages.`,
    tags: ["odds"],
    setId: 35,
  },
  {
    id: "078-finest-basketball-2025-odds",
    title: "Pack Odds Added: 2025-26 Topps Finest Basketball",
    date: "2026-03-30T12:00:00Z",
    summary: "Hobby and Breaker pack odds are now live for 2025-26 Topps Finest Basketball (223 entries).",
    description: `## Pack Odds: 2025-26 Topps Finest Basketball

### Hobby (217 entries)
- Base Common / Uncommon / Rare cards and all parallel tiers (Refractor, Oil Spill, Xfractor, Sky Blue, Purple, Blue, Green, Gold, Orange, Black, Red, SuperFractor)
- Geometric parallels across all base rarities
- Insert sets: Arrivals, Muse, First, Finishers — with all parallel tiers
- Autographs and Rookie Autographs — base through SuperFractor
- Baseline Autographs and Masters Autographs — base through SuperFractor
- Electrifying Signatures and Colossal Shots Autographs — Geometric tiers
- Case hits: Pulse (1:62), The Man (1:480), Headliners (1:648), Aura (1:962)

### Breaker (6 entries)
- Pulse, The Man, Headliners, Aura — base and SuperFractor`,
    tags: ["odds"],
    setId: 25,
  },

  // ─── March 29, 2026 ──────────────────────────────────────────────────────
  {
    id: "077-universe-wwe-2025-box-config",
    title: "Box Config Added: 2025 Topps Universe WWE",
    date: "2026-03-29T12:00:00Z",
    summary: "Hobby and Value Blaster box configurations are now live for 2025 Topps Universe WWE.",
    description: `## Box Configuration: 2025 Topps Universe WWE

### Hobby
- 12 cards per pack · 10 packs per box · 12 boxes per case
- **Guarantees:** 2 autographs, 1 relic, 3 numbered parallels, 1 ring parallel, 3 additional parallels, 12 inserts per box

### Value Blaster
- 6 cards per pack · 6 packs per box · 40 boxes per case
- **Guarantees:** 2 galaxy parallels, 1 numbered card, 3 inserts per box

Release date: February 27, 2026`,
    tags: ["box-config"],
    setId: 20,
  },
  // ─── March 28, 2026 ──────────────────────────────────────────────────────
  {
    id: "076-museum-collection-baseball-2025-box-config",
    title: "Box Config Added: 2025 Topps Museum Collection Baseball",
    date: "2026-03-28T23:50:00Z",
    summary: "Hobby box configuration is now live for 2025 Topps Museum Collection Baseball.",
    description: `## Box Configuration: 2025 Topps Museum Collection Baseball

### Hobby
- 8 cards per pack · 1 pack per box · 8 boxes per case
- **Guarantees:** 1 autograph relic, 1 autograph, 1 memorabilia card, 2 base parallels, 3 base cards per box

Release date: February 5, 2026`,
    tags: ["box-config"],
    setId: 42,
  },
  {
    id: "075-museum-collection-baseball-2025-odds",
    title: "Pack Odds Added: 2025 Topps Museum Collection Baseball",
    date: "2026-03-28T23:45:00Z",
    summary: "Hobby box pack odds are now live for 2025 Topps Museum Collection Baseball with 150 odds entries.",
    description: `## Pack Odds: 2025 Topps Museum Collection Baseball

### Hobby
150 pack odds entries covering base cards, parallels, autographs, relics, framed cards, signature swatches, book cards, cut signatures, and more.`,
    tags: ["odds"],
    setId: 42,
  },
  {
    id: "074-museum-collection-baseball-2025",
    title: "Checklist Added: 2025 Topps Museum Collection Baseball",
    date: "2026-03-28T23:30:00Z",
    summary: "Full checklist for 2025 Topps Museum Collection Baseball is now live with 26 insert sets and 1,079 cards.",
    description: `## Checklist: 2025 Topps Museum Collection Baseball

Premium tier set with 26 insert sets, 1,079 total cards, and 320 unique players.

Includes Base Set, Canvas Collection Original Player Autographs, Archival Autographs, Atelier Autographed Book Cards, Showpieces Autographs, Dual On Card Autographs, Triple On Card Autographs, Museum Framed Autographs, Framed HOF Autographs, Retrospective Signatures, Museum Framed Autograph Patch Cards, Museum Framed Dual Autograph Patch Book Cards, Momentous Material Jumbo Patch Autographs, Momentous Material Dual Jumbo Patch Autograph Book Cards, Single Player Signature Swatches (Dual, Triple, and Quad Relic Autographs), Autographed Jumbo Lumber Bat Relics, Dual Autographed Jumbo Lumber Bat Relics Book Cards, MLB Authenticated Relic Autograph Cards, Meaningful Material Relics, Museum Quality Cut Signatures, Museum Quality Cut Signature Relics, Four Player Primary Pieces Quad Relics, and Dual Player Primary Pieces Quad Relics (including Legends).

No parallels in this set.`,
    tags: ["checklist"],
    setId: 42,
  },
  {
    id: "073-bowman-draft-sapphire-box-config",
    title: "Box Config Added: 2025 Bowman Draft Sapphire Baseball",
    date: "2026-03-28T23:00:00Z",
    summary: "Hobby box configuration is now live for 2025 Bowman Draft Sapphire Baseball.",
    description: `## Box Configuration: 2025 Bowman Draft Sapphire Baseball

### Hobby
- 4 cards per pack · 8 packs per box · 10 boxes per case
- **Guarantees:** 1 auto per box, 3 numbered parallels per box

Release date: February 11, 2026`,
    tags: ["box-config"],
    setId: 41,
  },
  {
    id: "072-bowman-draft-sapphire-2025",
    title: "New Checklist: 2025 Bowman Draft Sapphire Baseball",
    date: "2026-03-28T22:00:00Z",
    summary: "Full checklist for 2025 Bowman Draft Sapphire Baseball is now live — 200 prospects, 263 cards across 4 insert sets with pack odds.",
    description: `## 2025 Bowman Draft Sapphire Baseball

- **200 prospects** from the 2025 MLB Draft class
- **200-card base set** with 6 Sapphire parallel types: Yellow /75, Gold /50, Orange /25, Black /10, Red /5, Padparadscha /1
- **Chrome Prospect Autographs** (30 cards) with 6 parallel tiers down to Padparadscha Sapphire /1
- **Sapphire Selections Autographs** (15 cards) with Orange /25, Red /5, Superfractor /1
- **Sapphire Selections** insert (18 cards) with Gold /50, Orange /25, Red /5, Superfractor /1
- Full pack odds included for all parallels and insert sets`,
    tags: ["checklist"],
    setId: 41,
  },
  {
    id: "071-stadium-club-ufc-box-config",
    title: "Box Config Added: 2025 Topps Stadium Club UFC",
    date: "2026-03-28T20:00:00Z",
    summary: "Hobby, Mega, and Value box configurations are now live for 2025 Topps Stadium Club UFC.",
    description: `## Box Configuration: 2025 Topps Stadium Club UFC

### Hobby
- 8 cards per pack · 16 packs per box · 16 boxes per case
- **Guarantees:** 2 autos per box, 16 Red Foil parallels, 2 Black Foil parallels, 1 Gold parallel, 1 numbered base parallel, 8 inserts, 16 Chrome variations, 2 Chrome Refractors

### Mega
- 10 cards per pack · 6 packs per box · 20 boxes per case
- **Guarantees:** 6 Teal Foil parallels, 3 Orange Foil parallels, 1 Black Foil parallel, 3 Chrome X-Fractor parallels

### Value
- 5 cards per pack · 6 packs per box · 40 boxes per case
- **Guarantees:** 6 Teal Foil parallels, 1 Black Foil parallel, 1 Sepia parallel, 1 Chrome Lava parallel

Release date: January 23, 2026`,
    tags: ["box-config"],
    setId: 40,
  },
  {
    id: "070-stadium-club-ufc-2025",
    title: "New Checklist: 2025 Topps Stadium Club UFC",
    date: "2026-03-28T18:00:00Z",
    summary: "Full checklist for 2025 Topps Stadium Club UFC is now live — 236 fighters, 923 cards across 17 insert sets.",
    description: `## 2025 Topps Stadium Club UFC

- **236 fighters** including legends and current UFC roster
- **200-card base set** with 16 parallel types including Red Foil, Gold Rainbow Foil /1, and Photographer's Proof
- **200-card Base Chrome** mirror with 10 refractor parallels including Superfractor /1
- **50 Base Image Variations** and **50 Rookie Design Variations**
- **6 autograph sets:** Base Autographs (96), Chrome Autographs (91), Beam Team Autographs (25), Co-Signers (9), Lone Star Signatures (29), Power Packed Autographs (35)
- **7 insert sets:** Hype Machines (20), Dynasty And Destiny (20), Instavision (10), Power Packed (20), Special Forces (30), Beam Team (20), Triumvirates (18)
- Co-Signers feature dual-autograph cards with fighter pairings`,
    tags: ["checklist"],
    setId: 40,
  },
  {
    id: "069-mcdonalds-allamerican-box-config",
    title: "Box Config Added: 2025 Topps Chrome McDonald's All-American Basketball",
    date: "2026-03-28T15:00:00Z",
    summary: "Hobby and Mega box configurations are now live for 2025 Topps Chrome McDonald's All-American Basketball.",
    description: `## Box Configuration: 2025 Topps Chrome McDonald's All-American Basketball

### Hobby
- 15 cards per pack · 4 packs per box · 12 boxes per case
- **Guarantees:** 3 autos per box

### Mega
- 10 cards per pack · 5 packs per box · 20 boxes per case

Release date: March 12, 2026`,
    tags: ["box-config"],
    setId: 39,
  },
  {
    id: "068-mcdonalds-allamerican-basketball-2025",
    title: "New Checklist: 2025 Topps Chrome McDonald's All-American Basketball",
    date: "2026-03-28T12:00:00Z",
    summary: "Full checklist for 2025 Topps Chrome McDonald's All-American Basketball is now live — 62 athletes, 400 cards across 12 insert sets.",
    description: `## 2025 Topps Chrome McDonald's All-American Basketball

- **62 athletes** across East and West rosters
- **100-card base set** featuring current high school prospects and McDonald's All-American alumni
- **5 autograph sets:** Billboard Ink, Legends Autographs, Winning Tags, Event Autographs, Golden Patch Autographs (170 auto cards)
- **6 insert sets:** High Rises, Top Recruits, Prospect Paths, Hype To Legacy, All-American Drip, Concrete Canvas (130 insert cards)
- **8 parallel types** per insert set including Refractor, Purple /299, Blue /199, Green /99, Gold /50, Orange /25, Red /5, and SuperFractor 1/1`,
    tags: ["checklist"],
    setId: 39,
  },
  // ─── March 27, 2026 ──────────────────────────────────────────────────────
  {
    id: "067-panini-select-ufc-box-config",
    title: "Box Config Added: 2022 Panini Select UFC",
    date: "2026-03-27T21:00:00Z",
    summary: "Hobby and Hobby Hybrid box configurations are now live for 2022 Panini Select UFC.",
    description: `## Box Configuration: 2022 Panini Select UFC

### Hobby
- 5 cards per pack · 12 packs per box · 12 boxes per case
- **Guarantees:** 2 autos + 1 memorabilia + 12 Prizm parallels per box

### Hobby Hybrid
- 6 cards per pack · 4 packs per box · 20 boxes per case
- **Guarantees:** 6 Prizm parallels per box

Release date: July 1, 2022`,
    tags: ["box-config"],
    setId: 22,
  },
  {
    id: "066-finest-basketball-box-config",
    title: "Box Config Added: 2025-26 Topps Finest Basketball",
    date: "2026-03-27T17:00:00Z",
    summary: "Hobby and Breaker's Delight box configurations are now live for 2025-26 Topps Finest Basketball.",
    description: `## Box Configuration: 2025-26 Topps Finest Basketball

### Hobby
- 10 cards per pack · 6 packs per box · 8 boxes per case
- **Guarantees:** 2 autos, 12 base parallels, 10 inserts, 6 uncommon base, 2 rare base per box

### Breaker's Delight
- 10 cards per pack · 1 pack per box · 8 boxes per case
- **Guarantees:** 3 autos, 5 base geometric parallels, 2 geometric inserts or case hits per box

Release date: February 26, 2026`,
    tags: ["box-config"],
    setId: 25,
  },
  {
    id: "065-topps-three-basketball-box-config",
    title: "Box Config Added: 2025-26 Topps Three Basketball",
    date: "2026-03-27T16:00:00Z",
    summary: "Hobby and First Day Issue box configurations are now live for 2025-26 Topps Three Basketball.",
    description: `## Box Configuration: 2025-26 Topps Three Basketball

### Hobby
- 4 cards per pack · 1 pack per box · 4 boxes per case
- **Guarantees:** 3 autos or auto relics + 1 base or insert per box

### First Day Issue
- 4 cards per pack · 1 pack per box
- **Guarantees:** 3 autos or auto relics + 1 FDI-exclusive Rookie Patch Auto + 1 base or insert per box`,
    tags: ["box-config"],
    setId: 37,
  },
  {
    id: "064-topps-three-basketball-2526",
    title: "New Set: 2025-26 Topps Three Basketball",
    date: "2026-03-27T15:00:00Z",
    summary: "Full checklist and pack odds for 2025-26 Topps Three Basketball — 100-card base set, 20 autograph sets, 7 insert sets, and 1,171 total cards.",
    description: `## 2025-26 Topps Three Basketball

The complete checklist and pack odds for 2025-26 Topps Three Basketball are now live.

### What's Included
- **100-card base set** (60 veterans, 40 rookies) with Bronze, Blue, Gold, Red, and Platinum parallels
- **20 autograph sets** including Rookie 3 Patch (Horizontal & Vertical), Relics Autographs Prime, Triple Relic Autographs, Veteran 3 Patch, Raindrops Signatures, Thunderdunk Signatures, and more
- **7 insert sets:** Ice Water, Flight Path, Architects, 3 And D, Monsters Of The Deep, The Paint, and Game Time Graphs
- **Triple Relic Autographs** feature 3-player cards with co-player links
- **Pack odds** for all 28 sections and their parallels`,
    tags: ["checklist", "odds"],
    setId: 37,
  },
  {
    id: "063-chrome-sapphire-basketball-box-config",
    title: "Box Config Added: 2025-26 Topps Chrome Basketball Sapphire",
    date: "2026-03-27T14:00:00Z",
    summary: "Hobby box configuration and release date are now live for 2025-26 Topps Chrome Basketball Sapphire.",
    description: `## Box Configuration: 2025-26 Topps Chrome Basketball Sapphire

### Hobby
- 4 cards per pack · 8 packs per box · 10 boxes per case
- **Guarantees:** 1 autograph per box

Release date: January 22, 2026`,
    tags: ["box-config"],
    setId: 26,
  },
  {
    id: "062-chrome-sapphire-basketball-pack-odds",
    title: "Pack Odds Added: 2025-26 Topps Chrome Basketball Sapphire",
    date: "2026-03-27T13:00:00Z",
    summary: "Pack odds are now live for 2025-26 Topps Chrome Basketball Sapphire — 43 parallels and autograph variants covered.",
    description: `## Pack Odds: 2025-26 Topps Chrome Basketball Sapphire

Official pack odds are now available for 2025-26 Topps Chrome Basketball Sapphire, covering all parallel tiers and autograph insert sets.

### Coverage
- **Base parallels:** Sapphire, Purple, Gold, Orange, Black, Red, and Padparadscha
- **Autograph sets:** Topps Chrome Autographs, TCAI Rookies, Next Stop Signatures, SKY-Write Signatures, Signature Style
- **Inserts:** Sapphire Selections (all tiers) and Infinity`,
    tags: ["odds"],
    setId: 26,
  },
  {
    id: "061-cosmic-chrome-basketball-2526",
    title: "New Checklist: 2025-26 Topps Cosmic Chrome Basketball",
    date: "2026-03-27T12:00:00Z",
    summary: "2025-26 Topps Cosmic Chrome Basketball is now in the app — 200-card base set plus 17 insert and autograph sets.",
    description: `## 2025-26 Topps Cosmic Chrome Basketball

The full checklist for 2025-26 Topps Cosmic Chrome Basketball is now live.

### What's Included
- **200-card base set** with rookie cards flagged
- **17 insert & autograph sets:** Cosmic Chrome Autographs, Singularity, Alien Autographs, Electro Static Signatures, First Flight Signatures, Galaxy Greats, Extraterrestrial Talent, Propulsion, Space Walk, Starfractor, Re Entry, Geocentric, First Light, Hyper Nova, Cosmic Dust, and Planetary Pursuit
- **Planetary Pursuit** features 10 planet-themed parallels (Sun through Pluto)
- **First Light** — all 30 cards are rookie cards`,
    tags: ["checklist"],
    setId: 35,
  },
  {
    id: "060-bowman-basketball-box-config",
    title: "Box Config Added: 2025-26 Topps Bowman Basketball",
    date: "2026-03-27T11:00:00Z",
    summary: "Hobby, Jumbo, Mega, Value, and Breaker's Delight box configurations are now live for 2025-26 Topps Bowman Basketball.",
    description: `## Box Configuration

Box configs for all five formats of 2025-26 Topps Bowman Basketball are now live. The Break Hit Calculator on the set page supports a Hobby / Jumbo toggle.

### Hobby
- 8 cards per pack · 20 packs per box · 12 boxes per case
- **Guarantees:** 1 NBA auto + 1 NCAA auto per box

### Jumbo
- 24 cards per pack · 12 packs per box · 8 boxes per case
- **Guarantees:** 2 NBA autos + 2 NCAA autos per box

### Mega
- 7 cards per pack · 6 packs per box · 20 boxes per case

### Value
- 10 cards per pack · 6 packs per box

### Breaker's Delight
- **Guarantees:** 2 NBA autos + 1 NCAA auto per box

Set releases **April 23, 2026**.`,
    tags: ["box-config"],
    setId: 34,
  },

  // ─── March 26, 2026 ──────────────────────────────────────────────────────
  {
    id: "059-updates-page",
    title: "Updates & Changelog Launched",
    date: "2026-03-26T15:30:00Z",
    summary: "Checklist2 now has a public changelog. Every checklist, box config, odds update, and feature launch is documented here.",
    description: `## What's New

Checklist2 now has a dedicated Updates page — the one you're reading right now.

Every time a checklist is added, box configs or pack odds are configured, or a new feature ships, an entry will be added here. Updates are sorted newest first and filterable by tag.

## Tags

- **Checklist** — a new card set has been seeded into the database
- **Box Config** — break format details (cards per pack, packs per box, auto guarantees) have been configured for a set
- **Odds** — pack odds data has been added, powering the Break Hit Calculator
- **Feature** — a new tool, page, or UI capability has been launched
- **Announcement** — general news about the platform

## Going Forward

This changelog reflects the full history of the app from initial launch through today. Future updates will be added as they happen.`,
    tags: ["feature", "announcement"],
  },
  // ─── March 25, 2026 ──────────────────────────────────────────────────────
  {
    id: "058-bowman-basketball-2526",
    title: "Checklist Added: 2025-26 Topps Bowman Basketball",
    date: "2026-03-25T17:00:00Z",
    summary: "2025-26 Topps Bowman Basketball is now live with 37 insert sets, 353 players, and 1,503 total cards — including NBA rookies, prospects, and dual autographs.",
    description: `## 2025-26 Topps Bowman Basketball

The full checklist for 2025-26 Topps Bowman Basketball has been seeded.

## Coverage

- **37 insert sets**
- **353 players** (NBA + college prospects)
- **1,503 total card appearances**
- **20 co-player links** (Bowman Dual Autographs)

## Insert Sets

**Base Cards**
- Base Set (200 cards, #1–55 NBA rookies, #56–200 veterans)
- Base Chrome Variation (BCV-1 through BCV-200)
- Red Rookie Variations (50 cards)
- Etched In Glass Variations
- Retrofractor Variations

**Prospects**
- Base Prospects (BPP-1 through BPP-100, college players)
- Chrome Prospects (BCP-1 through BCP-100)
- Chrome Prospects Etched In Glass Variations

**Autographs**
- Chrome Prospect Autographs (99 cards)
- Chrome Autographs (98 NBA players)
- Retrofractor Autographs
- Future Script Autographs
- Buzz Factor Autographs
- Opening Statement Signatures (25 rookies)
- Timeless Touch Signatures
- Paper Prospect Retail Autographs (100 cards)
- Paper Rookie and Veterans Retail Autographs (99 cards)
- Bowman Dual Autographs (10 dual-player cards)

**Inserts**
- Talent Tracker, Gen Next, Very Important Prospects, Bowman Verified
- ROY Favorites, Hobby Stars, Young Kings
- Rockstar Rookies, Greatness Loading, Mega Rookies, Mega Prospects
- Bowman Spotlights NBA & NIL
- Crystallized NBA & NIL
- Anime NBA & NIL
- Bowman GPK NBA & NIL

## Notable Rookies

Cooper Flagg (Dallas), Dylan Harper (San Antonio), Ace Bailey (Utah), VJ Edgecombe (Philadelphia), Kon Knueppel (Charlotte), Jeremiah Fears (New Orleans), and the full 2025 NBA Draft class.

## Prospects

AJ Dybantsa (BYU), Darryn Peterson (Kansas), Koa Peat (Arizona), Juju Watkins (USC), Sienna Betts (UCLA), and 95 more college players across both men's and women's basketball.`,
    tags: ["checklist"],
    setId: 34,
  },
  // ─── March 24, 2026 ──────────────────────────────────────────────────────
  {
    id: "054-topps-sets-coverage",
    title: "Topps Sets Coverage Page Rebuilt",
    date: "2026-03-24T20:00:00Z",
    summary: "The Topps Sets Coverage page now displays all 273 sets from the 2024–2026 catalog, grouped by year and sport, sourced from a static catalog.",
    description: `## Topps Sets Coverage — Full Catalog

The /sets/topps page has been rebuilt with a comprehensive static catalog covering every Topps set tracked on Checklist2.

## Coverage

- **273 sets** total
- **2026**: 26 sets
- **2025**: 130 sets
- **2025-26**: included within year groupings
- **2024**: 117 sets

## Design

- Grouped by year (collapsible sections)
- Sub-grouped by sport within each year
- Three status pills per set: Checklist, Box Config, Odds
- Same filter/search controls as before

## Sports Covered

Baseball, Basketball, Boxing, Entertainment, Football, MMA, Olympics, Racing, Soccer, Wrestling, and more.`,
    tags: ["feature"],
  },
  {
    id: "056-finest-pl-odds",
    title: "Pack Odds Added: 2026 Topps Finest Premier League",
    date: "2026-03-24T18:00:00Z",
    summary: "Pack odds have been configured for 2026 Topps Finest Premier League, covering 133 card types from base refractors to 1-of-1 Superfractors.",
    description: `## Pack Odds: 2026 Topps Finest Premier League

Pack odds are now live for the 2026 Topps Finest Premier League set. The Break Hit Calculator will now show expected hit rates for this set.

## Coverage

133 unique card types, including:

- Base refractor tiers (Common, Uncommon, Rare) with Saturday 3PM Refractors
- All parallel colors: Checkerboard, Blue, Purple, Green, Pearl, Gold, Orange, Black, Red, Superfractor
- Insert sets: Expected Brilliance, Swerve, Arrivals, Clean (all with parallel tiers)
- Swerve Fusion Variations (6 color combinations)
- Rare inserts: Nightmare Fuel, Gusto, Main Attraction, Polka, Aura, Headliners
- Finest Idols (Bronze, Silver, Gold)
- All autograph sets with full parallel runs
- Dual autograph sets (Finest Partnerships)

## Format

Single flat format — no hobby/jumbo split for this set.`,
    tags: ["odds"],
    setId: 33,
  },
  {
    id: "055-finest-pl-2026",
    title: "Checklist Added: 2026 Topps Finest Premier League",
    date: "2026-03-24T15:30:00Z",
    summary: "2026 Topps Finest Premier League is now live — a Chrome-tier soccer set with 21 insert sets, 307 players, and 767 appearances.",
    description: `## 2026 Topps Finest Premier League

The full checklist for 2026 Topps Finest Premier League (season 2025-26) is now live. This is a Chrome-tier soccer set featuring Premier League players.

## Coverage

- **21 insert sets**
- **307 players**
- **767 total card appearances**
- **30 co-player links** (Finest Partnerships dual autographs)

## Key Insert Sets

- Base Set (Common, Uncommon, Rare tiers with full refractor parallels)
- Expected Brilliance, Swerve, Arrivals, Clean
- Swerve Fusion Variations (6 color combos)
- Nightmare Fuel, Gusto, Main Attraction, Polka, Aura, Headliners
- Finest Idols (Bronze /1200, Silver /2400, Gold /4752)
- Finest Autographs with 10 parallel tiers
- Finest Moments Autographs
- Finest Seasons 1995-96
- Finest Partnerships (dual autographs)
- Arrivals Autograph Edition
- Main Attraction Autograph Edition
- Gustographs
- Finest Fans`,
    tags: ["checklist"],
    setId: 33,
  },
  {
    id: "057-logo-updated",
    title: "App Logo Updated",
    date: "2026-03-24T11:00:00Z",
    summary: "Checklist2 has a new SVG logo with proper light/dark mode support — black text on light backgrounds, white text on dark.",
    description: `## New Logo

The Checklist2 wordmark has been updated with new SVG assets that properly support both light and dark mode.

## Details

- **Light mode**: dark logo (black lettering, gold "2")
- **Dark mode**: light logo (white lettering, gold "2")
- Rendered at 40px height in the navbar, 50px in the footer
- 4:1 aspect ratio (6000×1500 viewBox) — width is auto-calculated

The logo appears in the top-left navbar and the footer.`,
    tags: ["feature"],
  },
  // ─── March 23, 2026 ──────────────────────────────────────────────────────
  {
    id: "005-checklists-sorted-newest",
    title: "Feature: Checklists Sorted Newest First",
    date: "2026-03-23T15:30:00Z",
    summary: "The Checklists page now sorts sets by when they were added to the database, newest first — so the most recently seeded sets are always at the top.",
    description: `## Checklists — Sorted Newest First

Sets on the /checklists page are now sorted by database insertion order (newest first), so newly seeded sets immediately surface at the top of the list without any manual reordering.`,
    tags: ["feature"],
  },
  {
    id: "052-topps-basketball-box-config",
    title: "Box Config Added: 2025-26 Topps Basketball",
    date: "2026-03-23T11:00:00Z",
    summary: "Box configuration is now set for 2025-26 Topps Basketball in both hobby (12 cards/pack × 20 packs) and jumbo (40 cards/pack × 10 packs) formats.",
    description: `## Box Config: 2025-26 Topps Basketball

Break format details have been configured for 2025-26 Topps Basketball, enabling the Break Hit Calculator for both hobby and jumbo boxes.

## Hobby Box

- 12 cards per pack
- 20 packs per box
- 12 boxes per case
- 1 auto or relic per box (guaranteed)

## Jumbo Box

- 40 cards per pack
- 10 packs per box
- 8 boxes per case
- 1 auto per box, 1 relic per box (guaranteed)

The Break Hit Calculator now shows a hobby/jumbo toggle for this set.`,
    tags: ["box-config"],
    setId: 31,
  },
  // ─── March 22, 2026 ──────────────────────────────────────────────────────
  {
    id: "053-topps-basketball-odds",
    title: "Pack Odds Added: 2025-26 Topps Basketball",
    date: "2026-03-22T15:00:00Z",
    summary: "Pack odds are now live for 2025-26 Topps Basketball in both hobby and jumbo formats, enabling accurate break hit calculations for both box types.",
    description: `## Pack Odds: 2025-26 Topps Basketball

Hobby and jumbo pack odds are now configured for 2025-26 Topps Basketball. The Break Hit Calculator toggle between hobby and jumbo is now fully functional for this set.

## Format

Nested hobby/jumbo structure — both box formats have distinct odds for every parallel and insert set.

## Coverage

All base parallels, insert sets, and autograph sets including:
- Base Gold, FoilFractor, Purple Rainbow, Rainbow Foilboard
- All insert parallels
- Flagship Real Ones Autographs (hobby and jumbo)
- All signature sub-sets with parallel tiers

## ODDS_KEY_OVERRIDES

17 name-mapping overrides were added to reconcile the database insert set names with the pack odds key naming convention (e.g., plural vs. singular, article differences, "1980-81 Topps Basketball" insert prefix).`,
    tags: ["odds"],
    setId: 31,
  },
  // ─── March 21, 2026 ──────────────────────────────────────────────────────
  {
    id: "051-topps-basketball-2526",
    title: "Checklist Added: 2025-26 Topps Basketball",
    date: "2026-03-21T16:00:00Z",
    summary: "2025-26 Topps Basketball (Flagship) is now live — the full NBA set including Base, Stars of the NBA, All-Rookie Team, and all autograph sub-sets.",
    description: `## 2025-26 Topps Basketball

The complete checklist for 2025-26 Topps Basketball (Flagship tier) is now live.

## Coverage

Full set with all insert sets and parallels, including:

- Base Set (complete roster)
- Stars of the NBA
- All-Rookie Team
- Flagship Real Ones Autographs (with all numbered parallels)
- 1980-81 Topps Basketball (retro insert)
- Rookie Photo Shoot Autographs
- Rookie Photo Shoot Dual Autographs
- And more

## Release Date

October 23, 2025`,
    tags: ["checklist"],
    setId: 31,
  },
  // ─── March 20, 2026 ──────────────────────────────────────────────────────
  {
    id: "046-hobby-jumbo-toggle",
    title: "Feature: Hobby/Jumbo Toggle in Break Hit Calculator",
    date: "2026-03-20T14:00:00Z",
    summary: "The Break Hit Calculator now supports a hobby/jumbo toggle when a set has separate odds for each format, showing side-by-side expected hit rates.",
    description: `## Hobby/Jumbo Toggle

The Break Hit Calculator now supports sets that have separate pack odds for hobby and jumbo boxes.

## How It Works

When a set's pack odds are stored in nested hobby/jumbo format, a toggle appears at the top of the calculator. Switching between the two updates all expected hit rates and slot counts simultaneously.

Sets currently supporting the toggle:
- 2025-26 Topps Basketball
- 2026 Topps Series 1 Baseball

## Implementation

Pack odds stored as nested \`{ "hobby": {...}, "jumbo": {...} }\` automatically activate the toggle. Flat odds sets continue to work as before.`,
    tags: ["feature"],
  },
  // ─── March 19, 2026 ──────────────────────────────────────────────────────
  {
    id: "041-chrome-ufc-hopefuls-2024",
    title: "Checklist Added: 2024 Topps Chrome U.S. Olympic & Paralympic Team Hopefuls",
    date: "2026-03-19T16:00:00Z",
    summary: "The 2024 Topps Chrome U.S. Olympic & Paralympic Team Hopefuls checklist is now live on Checklist2.",
    description: `## 2024 Topps Chrome U.S. Olympic & Paralympic Team Hopefuls

Chrome-tier set tracking U.S. Olympic and Paralympic hopefuls ahead of the Paris 2024 Games. Full checklist now live.`,
    tags: ["checklist"],
    setId: 29,
  },
  {
    id: "050-olympic-hopefuls-2024",
    title: "Checklist Added: 2024 Topps Chrome U.S. Olympic & Paralympic Team Hopefuls",
    date: "2026-03-19T14:30:00Z",
    summary: "2024 Topps Chrome U.S. Olympic & Paralympic Team Hopefuls is now live, covering the full checklist of U.S. hopefuls across all Olympic disciplines.",
    description: `## 2024 Topps Chrome U.S. Olympic & Paralympic Team Hopefuls

The complete checklist for 2024 Topps Chrome U.S. Olympic & Paralympic Team Hopefuls is now live.

This Chrome-tier set covers athletes across the full spectrum of U.S. Olympic and Paralympic sports ahead of the 2024 Paris Games.`,
    tags: ["checklist"],
    setId: 29,
  },
  {
    id: "039-chrome-ufc-2025-odds",
    title: "Pack Odds Added: 2025 Topps Chrome UFC",
    date: "2026-03-19T12:30:00Z",
    summary: "Pack odds are now live for 2025 Topps Chrome UFC, covering all refractor parallels and autograph tiers.",
    description: `## Pack Odds: 2025 Topps Chrome UFC

Full pack odds are now configured for 2025 Topps Chrome UFC. All refractor parallels and autograph tiers are covered.`,
    tags: ["odds"],
    setId: 28,
  },
  {
    id: "040-chrome-ufc-2025-box",
    title: "Box Config Added: 2025 Topps Chrome UFC",
    date: "2026-03-19T12:00:00Z",
    summary: "Box configuration has been added for 2025 Topps Chrome UFC, enabling break hit calculations for this Chrome-tier MMA set.",
    description: `## Box Config: 2025 Topps Chrome UFC

Break format details are now configured for 2025 Topps Chrome UFC, enabling the Break Hit Calculator for this set.`,
    tags: ["box-config"],
    setId: 28,
  },
  {
    id: "049-chrome-ufc-2025",
    title: "Checklist Added: 2025 Topps Chrome UFC",
    date: "2026-03-19T11:00:00Z",
    summary: "2025 Topps Chrome UFC is now live — a Chrome-tier MMA set covering the full UFC roster with refractor parallels.",
    description: `## 2025 Topps Chrome UFC

The complete checklist for 2025 Topps Chrome UFC is now live.

Chrome-tier UFC set featuring the full active roster with the standard Topps Chrome refractor parallel structure.`,
    tags: ["checklist"],
    setId: 28,
  },
  // ─── March 18, 2026 ──────────────────────────────────────────────────────
  {
    id: "048-heritage-baseball-2026",
    title: "Checklist Added: 2026 Topps Heritage Baseball",
    date: "2026-03-18T14:00:00Z",
    summary: "2026 Topps Heritage Baseball is now live, bringing the retro design set's complete checklist to the platform.",
    description: `## 2026 Topps Heritage Baseball

The complete checklist for 2026 Topps Heritage Baseball is now live.

The Heritage set pays homage to classic Topps designs. This Standard-tier set covers the full MLB roster with the vintage aesthetic parallels and short prints characteristic of the Heritage line.`,
    tags: ["checklist"],
    setId: 27,
  },
  {
    id: "038-panini-select-ufc-2022",
    title: "Checklist Added: 2022 Panini Select UFC",
    date: "2026-03-18T12:30:00Z",
    summary: "2022 Panini Select UFC is now live — expanding Checklist2's MMA coverage beyond Topps to include Panini's UFC offering.",
    description: `## 2022 Panini Select UFC

The checklist for 2022 Panini Select UFC is now live. This is the first non-Topps set on Checklist2, expanding coverage to include Panini's premium UFC offering from the 2022 season.`,
    tags: ["checklist"],
    setId: 22,
  },
  {
    id: "037-chrome-sapphire-formula1",
    title: "Checklist Added: 2025 Topps Chrome Sapphire Formula 1",
    date: "2026-03-18T11:00:00Z",
    summary: "2025 Topps Chrome Sapphire Formula 1 is now live — a premium Sapphire-tier F1 set covering the full 2025 grid.",
    description: `## 2025 Topps Chrome Sapphire Formula 1

The Sapphire-tier Chrome set for Formula 1 is now live. Coverage spans the full 2025 F1 grid with the exclusive Sapphire refractor parallel structure unique to this premium product.`,
    tags: ["checklist"],
    setId: 21,
  },
  {
    id: "018-chrome-premier-league-2026",
    title: "Checklist Added: 2026 Topps Chrome Premier League",
    date: "2026-03-18T10:00:00Z",
    summary: "2026 Topps Chrome Premier League is now live — Chrome-tier soccer coverage for the 2025-26 Premier League season.",
    description: `## 2026 Topps Chrome Premier League

The full checklist for 2026 Topps Chrome Premier League (2025-26 season) is now live. Chrome-tier with standard refractor parallels across all cards.`,
    tags: ["checklist"],
    setId: 13,
  },
  // ─── March 17, 2026 ──────────────────────────────────────────────────────
  {
    id: "044-topps-sets-page",
    title: "Feature: Topps Sets Coverage Page",
    date: "2026-03-17T13:00:00Z",
    summary: "A dedicated Topps Sets Coverage page at /sets/topps now shows the full Topps catalog organized by year and sport with checklist/config/odds status indicators.",
    description: `## Topps Sets Coverage

A new page at /sets/topps provides a comprehensive view of the entire Topps catalog tracked on Checklist2.

## Features

- Sets organized by year, then by sport
- Three status pills per set:
  - **Checklist**: whether the full card list is in the database
  - **Box Config**: whether break format details are configured
  - **Odds**: whether pack odds are available for the Break Hit Calculator
- Collapsible year sections
- Sport filter tabs`,
    tags: ["feature"],
  },
  // ─── March 16, 2026 ──────────────────────────────────────────────────────
  {
    id: "022-royalty-ufc-odds",
    title: "Pack Odds Added: 2025 Topps Royalty UFC",
    date: "2026-03-16T15:20:00Z",
    summary: "Pack odds are now live for 2025 Topps Royalty UFC.",
    description: `## Pack Odds: 2025 Topps Royalty UFC

Full pack odds have been configured for 2025 Topps Royalty UFC.`,
    tags: ["odds"],
    setId: 14,
  },
  {
    id: "021-royalty-ufc-box",
    title: "Box Config Added: 2025 Topps Royalty UFC",
    date: "2026-03-16T15:00:00Z",
    summary: "Box configuration has been added for 2025 Topps Royalty UFC.",
    description: `## Box Config: 2025 Topps Royalty UFC

Break format details are now configured for 2025 Topps Royalty UFC, enabling break hit calculations for this premium MMA product.`,
    tags: ["box-config"],
    setId: 14,
  },
  {
    id: "033-series1-baseball-odds",
    title: "Pack Odds Added: 2026 Topps Series 1 Baseball",
    date: "2026-03-16T13:20:00Z",
    summary: "Pack odds are now live for 2026 Topps Series 1 Baseball in both hobby and jumbo formats.",
    description: `## Pack Odds: 2026 Topps Series 1 Baseball

Full hobby and jumbo pack odds are now configured for 2026 Topps Series 1 Baseball. The Break Hit Calculator's hobby/jumbo toggle is active for this set.`,
    tags: ["odds"],
    setId: 18,
  },
  {
    id: "034-series1-baseball-box",
    title: "Box Config Added: 2026 Topps Series 1 Baseball",
    date: "2026-03-16T13:00:00Z",
    summary: "Box configuration is now set for 2026 Topps Series 1 Baseball in hobby and jumbo formats.",
    description: `## Box Config: 2026 Topps Series 1 Baseball

Break format details have been configured for 2026 Topps Series 1 Baseball in both hobby and jumbo formats, enabling the Break Hit Calculator with the hobby/jumbo toggle.`,
    tags: ["box-config"],
    setId: 18,
  },
  {
    id: "028-chrome-sapphire-basketball-odds",
    title: "Pack Odds Added: 2025-26 Topps Chrome Sapphire Basketball",
    date: "2026-03-16T11:20:00Z",
    summary: "Pack odds are now live for 2025-26 Topps Chrome Sapphire Basketball.",
    description: `## Pack Odds: 2025-26 Topps Chrome Sapphire Basketball

Full pack odds are configured for 2025-26 Topps Chrome Sapphire Basketball. All numbered parallel tiers are covered.`,
    tags: ["odds"],
    setId: 26,
  },
  {
    id: "029-chrome-sapphire-basketball-box",
    title: "Box Config Added: 2025-26 Topps Chrome Sapphire Basketball",
    date: "2026-03-16T11:00:00Z",
    summary: "Box configuration has been added for 2025-26 Topps Chrome Sapphire Basketball.",
    description: `## Box Config: 2025-26 Topps Chrome Sapphire Basketball

Break format details are now configured for 2025-26 Topps Chrome Sapphire Basketball, enabling break hit calculations for this premium product.`,
    tags: ["box-config"],
    setId: 26,
  },
  {
    id: "025-finest-basketball-odds",
    title: "Pack Odds Added: 2025-26 Topps Finest Basketball",
    date: "2026-03-16T10:20:00Z",
    summary: "Pack odds are now live for 2025-26 Topps Finest Basketball covering all refractor parallels and autograph tiers.",
    description: `## Pack Odds: 2025-26 Topps Finest Basketball

Full pack odds are configured for 2025-26 Topps Finest Basketball. All refractor parallels and autograph sets are covered.`,
    tags: ["odds"],
    setId: 25,
  },
  {
    id: "026-finest-basketball-box",
    title: "Box Config Added: 2025-26 Topps Finest Basketball",
    date: "2026-03-16T10:00:00Z",
    summary: "Box configuration has been added for 2025-26 Topps Finest Basketball.",
    description: `## Box Config: 2025-26 Topps Finest Basketball

Break format details are now configured for 2025-26 Topps Finest Basketball, enabling the Break Hit Calculator for this Premium-tier Chrome set.`,
    tags: ["box-config"],
    setId: 25,
  },
  // ─── March 15, 2026 ──────────────────────────────────────────────────────
  {
    id: "047-terms-privacy",
    title: "Terms of Use & Privacy Policy Pages Added",
    date: "2026-03-15T15:00:00Z",
    summary: "Terms of Use and Privacy Policy pages are now live at /terms and /privacy.",
    description: `## Legal Pages

Terms of Use (/terms) and Privacy Policy (/privacy) pages are now live.

These pages cover how Checklist2 handles data, what the platform's terms of use are, and user rights regarding any information collected through the site.`,
    tags: ["announcement"],
  },
  {
    id: "045-resources-section",
    title: "Resources Section Launched",
    date: "2026-03-15T11:00:00Z",
    summary: "The Resources section is live at /resources with three guides: Glossary, Break Hit Calculator explainer, and Break Sheet Builder explainer.",
    description: `## Resources

The Resources section (/resources) is now live with three detailed guides:

## Glossary (/resources/glossary)

Definitions for every term and data point used across the app — from print runs to box configs to pack odds.

## Break Hit Calculator Guide (/resources/break-hit-calculator)

Explains how the calculator works, what it means for your breaks, and how to interpret the expected hit rates.

## Break Sheet Builder Guide (/resources/break-sheet-builder)

Documents how the Break Sheet Builder generates Whatnot-ready CSVs, what each column contains, and how to use the output in your streams.`,
    tags: ["feature"],
  },
  // ─── March 14, 2026 ──────────────────────────────────────────────────────
  {
    id: "043-overview-page",
    title: "Feature: Overview Stats Page",
    date: "2026-03-14T17:00:00Z",
    summary: "The Overview page at /overview shows aggregate stats across the entire Checklist2 database — total sets, players, cards, and more.",
    description: `## Overview Stats

The /overview page provides a high-level summary of everything in the Checklist2 database:

- Total sets seeded
- Total players tracked
- Total card appearances
- Breakdown by sport and tier
- Recently added sets`,
    tags: ["feature"],
  },
  {
    id: "042-analytics-page",
    title: "Feature: Analytics / Searches Page",
    date: "2026-03-14T14:30:00Z",
    summary: "The Searches page at /admin/analytics tracks what players and sets users are looking up most, showing search trends across the platform.",
    description: `## Analytics — Top Searches

The /admin/analytics page is now live, showing search trends across the platform.

## What's Tracked

- Top player searches by volume
- Top set views
- Search trends over time (1h, 24h, 7d, 30d time range selector)

This helps identify which players are hot right now and which sets are getting the most interest.`,
    tags: ["feature"],
  },
  {
    id: "020-winter-olympics-2026",
    title: "Checklist Added: 2026 Topps Chrome U.S. Winter Olympics",
    date: "2026-03-14T11:30:00Z",
    summary: "2026 Topps Chrome U.S. Winter Olympics & Paralympic Team Hopefuls is now live, covering U.S. athletes heading to the 2026 Milan-Cortina Games.",
    description: `## 2026 Topps Chrome U.S. Winter Olympics & Paralympic Team Hopefuls

The full checklist is now live for this Chrome-tier Olympics set covering U.S. hopefuls for the 2026 Milan-Cortina Winter Games.`,
    tags: ["checklist"],
    setId: 15,
  },
  {
    id: "019-royalty-ufc-2025",
    title: "Checklist Added: 2025 Topps Royalty UFC",
    date: "2026-03-14T10:00:00Z",
    summary: "2025 Topps Royalty UFC is now live — a Premium-tier MMA set featuring a curated checklist of top UFC fighters with on-card autographs.",
    description: `## 2025 Topps Royalty UFC

The checklist for 2025 Topps Royalty UFC is now live. Royalty is a Premium-tier product focused on top-tier UFC talent with premium on-card autograph content.`,
    tags: ["checklist"],
    setId: 14,
  },
  // ─── March 13, 2026 ──────────────────────────────────────────────────────
  {
    id: "035-series1-baseball-2026",
    title: "Checklist Added: 2026 Topps Series 1 Baseball",
    date: "2026-03-13T18:30:00Z",
    summary: "2026 Topps Series 1 Baseball is now live — the flagship MLB set with the full roster, short prints, and all insert configurations.",
    description: `## 2026 Topps Series 1 Baseball

The flagship Topps baseball set for 2026 is now live. Series 1 covers the full MLB roster with base cards, short prints, and all flagship insert sets.`,
    tags: ["checklist"],
    setId: 18,
  },
  {
    id: "036-universe-wwe-2025",
    title: "Checklist Added: 2025 Topps Universe WWE",
    date: "2026-03-13T17:15:00Z",
    summary: "2025 Topps Universe WWE is now live, bringing professional wrestling coverage to the Checklist2 platform.",
    description: `## 2025 Topps Universe WWE

The full checklist for 2025 Topps Universe WWE is now live. This is Checklist2's first wrestling set, expanding coverage from MMA/UFC into professional wrestling.`,
    tags: ["checklist"],
    setId: 20,
  },
  {
    id: "030-chrome-sapphire-basketball",
    title: "Checklist Added: 2025-26 Topps Chrome Sapphire Basketball",
    date: "2026-03-13T16:00:00Z",
    summary: "2025-26 Topps Chrome Sapphire Basketball is now live — the premium Sapphire-tier version of Chrome NBA, numbered throughout.",
    description: `## 2025-26 Topps Chrome Sapphire Basketball

The Sapphire-tier Chrome set for NBA basketball is now live. All cards in this premium product are numbered, with the Sapphire refractor as the base parallel.`,
    tags: ["checklist"],
    setId: 26,
  },
  {
    id: "027-finest-basketball-2526",
    title: "Checklist Added: 2025-26 Topps Finest Basketball",
    date: "2026-03-13T15:00:00Z",
    summary: "2025-26 Topps Finest Basketball is now live — a Premium-tier Chrome set featuring the full NBA roster with Finest's signature refractor parallels.",
    description: `## 2025-26 Topps Finest Basketball

The full checklist for 2025-26 Topps Finest Basketball is now live. Finest is a Premium-tier Chrome product featuring refractor-based parallels across all inserts.`,
    tags: ["checklist"],
    setId: 25,
  },
  {
    id: "024-midnight-basketball-2526",
    title: "Checklist Added: 2025-26 Topps Midnight Basketball",
    date: "2026-03-13T14:00:00Z",
    summary: "2025-26 Topps Midnight Basketball is now live — a Standard-tier NBA set with Midnight's distinctive dark foil aesthetic.",
    description: `## 2025-26 Topps Midnight Basketball

The checklist for 2025-26 Topps Midnight Basketball is now live. Midnight is a Standard-tier product featuring dark foil aesthetics across base and parallels.`,
    tags: ["checklist"],
    setId: 24,
  },
  {
    id: "023-cactus-jack-basketball",
    title: "Checklist Added: 2025-26 Topps Chrome Cactus Jack Basketball",
    date: "2026-03-13T13:00:00Z",
    summary: "2025-26 Topps Chrome Cactus Jack Basketball is now live — the Travis Scott collaboration Chrome set featuring unique Cactus Jack-themed parallels.",
    description: `## 2025-26 Topps Chrome Cactus Jack Basketball

The full checklist for 2025-26 Topps Chrome Cactus Jack Basketball is now live. This Chrome-tier collaboration set features Cactus Jack (Travis Scott) themed design elements and unique parallel colorways not found in standard Chrome.`,
    tags: ["checklist"],
    setId: 23,
  },
  {
    id: "016-mcdonald-allamerican-2025",
    title: "Checklist Added: 2025 Topps Chrome McDonald's All-American",
    date: "2026-03-13T11:45:00Z",
    summary: "2025 Topps Chrome McDonald's All-American is now live, covering the top high school basketball prospects from the 2025 game.",
    description: `## 2025 Topps Chrome McDonald's All-American

The checklist for 2025 Topps Chrome McDonald's All-American is now live. This Chrome-tier set covers the elite high school basketball prospects who participated in the 2025 McDonald's All-American Game.`,
    tags: ["checklist"],
    setId: 39,
  },
  {
    id: "015-chrome-basketball-2526",
    title: "Checklist Added: 2025-26 Topps Chrome Basketball",
    date: "2026-03-13T11:00:00Z",
    summary: "2025-26 Topps Chrome Basketball is now live — Chrome-tier NBA coverage with the full roster and refractor parallels.",
    description: `## 2025-26 Topps Chrome Basketball

The full checklist for 2025-26 Topps Chrome Basketball is now live. Chrome-tier with standard refractor parallels across the full NBA roster.`,
    tags: ["checklist"],
  },
  {
    id: "017-bowmans-best-2025",
    title: "Checklist Added: 2025 Bowman's Best Baseball",
    date: "2026-03-13T10:00:00Z",
    summary: "2025 Bowman's Best Baseball is now live — a Premium-tier baseball product featuring MLB prospects and veterans with on-card autographs.",
    description: `## 2025 Bowman's Best Baseball

The full checklist for 2025 Bowman's Best Baseball is now live. Bowman's Best is a Premium-tier product featuring both MLB prospects and veterans with on-card autograph content.`,
    tags: ["checklist"],
    setId: 12,
  },
  // ─── March 12, 2026 ──────────────────────────────────────────────────────
  {
    id: "032-break-sheet-builder",
    title: "Feature: Break Sheet Builder Launched",
    date: "2026-03-12T14:30:00Z",
    summary: "The Break Sheet Builder generates Whatnot-ready CSV exports for any set's checklist, formatted for direct import into break streams.",
    description: `## Break Sheet Builder

The Break Sheet Builder is now live, accessible from any set's checklist page.

## What It Does

Generates a Whatnot-compatible CSV file for any card set, structured for direct import into your break stream. Each row represents one slot in the break.

## Columns Included

- Slot number
- Player name
- Team
- Card number
- Insert set
- Rookie status
- Parallel (if applicable)

## How to Use

1. Open any set's checklist
2. Filter to the insert set and parallels you're breaking
3. Click "Build Break Sheet"
4. Download the CSV and import to Whatnot`,
    tags: ["feature"],
  },
  {
    id: "031-pack-odds-page",
    title: "Feature: Pack Odds Page Launched",
    date: "2026-03-12T10:30:00Z",
    summary: "Each set now has a dedicated Pack Odds page showing the pull rate for every card type, powering the Break Hit Calculator.",
    description: `## Pack Odds Page

Every set with odds data now has a dedicated /sets/[id]/odds page showing the full odds table.

## What's Shown

- Card type (insert set + parallel)
- Pack odds denominator (1-in-X)
- Expected hits per hobby box
- Expected hits per jumbo box (where applicable)

The odds data also powers the Break Hit Calculator — no separate setup needed.`,
    tags: ["feature"],
  },
  // ─── March 11, 2026 ──────────────────────────────────────────────────────
  {
    id: "014-athlete-leaderboard",
    title: "Feature: Athlete Leaderboard Launched",
    date: "2026-03-11T15:30:00Z",
    summary: "The Players page now ranks athletes by checklist presence — most unique cards, highest total print run, and most 1-of-1s across all sets.",
    description: `## Athlete Leaderboard

The /players page ranks every athlete in the database by their checklist footprint across all seeded sets.

## Metrics

- **Unique Cards**: total number of distinct card variants (base + all numbered parallels)
- **Total Print Run**: sum of all numbered parallel print runs
- **One-of-Ones**: count of /1 cards
- **Insert Sets**: number of distinct insert sets the player appears in

## Filters

- Filter by sport
- Filter by rookie/veteran status
- Search by player name

Individual player pages at /players/[id] show the full breakdown by set.`,
    tags: ["feature"],
  },
  {
    id: "013-break-hit-calculator",
    title: "Feature: Break Hit Calculator Launched",
    date: "2026-03-11T11:30:00Z",
    summary: "The Break Hit Calculator uses pack odds to show how many autographs, refractors, and key cards you should expect from any box configuration.",
    description: `## Break Hit Calculator

The Break Hit Calculator is now available on every set page that has pack odds configured.

## How It Works

1. Select a box format (hobby, jumbo, mega, etc.)
2. The calculator multiplies pack odds × (cards per box) to derive expected hit counts
3. Results are grouped by card category: autographs, numbered parallels, base inserts

## Key Stats Shown

- Expected autos per box
- Expected numbered cards per box (by color tier)
- Expected 1/1s per case
- Full odds table sorted by rarity

## Sets Supported

Any set with pack odds configured. As more sets get odds data, the calculator automatically works for them.`,
    tags: ["feature"],
  },
  // ─── March 10, 2026 ──────────────────────────────────────────────────────
  {
    id: "008-light-dark-mode",
    title: "Feature: Light/Dark Mode Toggle",
    date: "2026-03-10T17:30:00Z",
    summary: "Checklist2 now supports light and dark mode with a toggle in the top-right corner. Your preference is saved across sessions.",
    description: `## Light/Dark Mode

Checklist2 now supports both light and dark mode. The toggle is in the top-right corner of every page.

## Implementation Details

- Dark mode is the default
- Preference is saved to localStorage
- A blocking script prevents flash-of-unstyled-content (FOUC) on page load
- Light mode inverts the zinc color scale so the app looks natural in either mode
- Smooth 175ms transitions on color changes (excluding images and video)

Your preference persists across sessions and browser restarts.`,
    tags: ["feature"],
  },
  {
    id: "007-set-detail-pages",
    title: "Feature: Set Detail Pages with Player Search",
    date: "2026-03-10T14:00:00Z",
    summary: "Every seeded set now has a detail page with the full card list, insert set navigation, and player search functionality.",
    description: `## Set Detail Pages

Every set in the database has a full detail page at /sets/[id] with:

## Checklist View

- Full card list organized by insert set
- Toggle between insert sets using the sidebar
- Rookie indicator badges
- Card numbers for every card
- Team names

## Player Search

Search any player name to filter the checklist to only their cards. Results highlight every insert set and parallel the player appears in.

## Break Hit Calculator

For sets with pack odds configured, the calculator is embedded directly on the page.

## Pack Odds Tab

Separate tab showing the full odds table for every card type.`,
    tags: ["feature"],
  },
  {
    id: "006-checklists-page",
    title: "Feature: Checklists Browsing Page",
    date: "2026-03-10T11:00:00Z",
    summary: "The Checklists page at /checklists lets you browse all seeded sets, filter by sport, and search by set name — sorted by most recently added.",
    description: `## Checklists Page

The /checklists page is the main entry point for browsing every set in the database.

## Features

- Card grid showing all sets with sample images
- Sport filter tabs (Basketball, Baseball, Soccer, MMA, etc.)
- Set name search
- Tier badges (Chrome, Sapphire, Premium, Prizm, Standard)
- Sorted newest-first so freshly seeded sets appear at the top
- Rookie indicator showing how many RC players are in each set`,
    tags: ["feature"],
  },
  // ─── March 9, 2026 ───────────────────────────────────────────────────────
  {
    id: "012-midnight-ufc-2024",
    title: "Checklist Added: 2024 Topps Midnight UFC",
    date: "2026-03-09T23:48:00Z",
    summary: "2024 Topps Midnight UFC is now live, rounding out the Midnight MMA coverage alongside the 2025 edition.",
    description: `## 2024 Topps Midnight UFC

The checklist for 2024 Topps Midnight UFC is now live alongside the 2025 edition. Both Midnight UFC products are now fully searchable on Checklist2.`,
    tags: ["checklist"],
    setId: 9,
  },
  {
    id: "011-midnight-ufc-2025",
    title: "Checklist Added: 2025 Topps Midnight UFC",
    date: "2026-03-09T23:30:00Z",
    summary: "2025 Topps Midnight UFC is now live — a Standard-tier MMA set featuring UFC's top fighters with Midnight's signature dark aesthetic.",
    description: `## 2025 Topps Midnight UFC

The checklist for 2025 Topps Midnight UFC is now live. Standard-tier MMA product featuring dark foil aesthetics and the full UFC active roster.`,
    tags: ["checklist"],
    setId: 8,
  },
  {
    id: "010-chrome-mls-2025",
    title: "Checklist Added: 2025 Topps Chrome MLS",
    date: "2026-03-09T23:10:00Z",
    summary: "2025 Topps Chrome MLS is now live — Chrome-tier soccer coverage for Major League Soccer's 2025 season.",
    description: `## 2025 Topps Chrome MLS

The full checklist for 2025 Topps Chrome MLS is now live. Chrome-tier product covering the complete MLS roster for the 2025 season with standard refractor parallels.`,
    tags: ["checklist"],
    setId: 6,
  },
  {
    id: "009-uefa-club-competitions-2526",
    title: "Checklist Added: 2025-26 Topps UEFA Club Competitions",
    date: "2026-03-09T22:50:00Z",
    summary: "2025-26 Topps UEFA Club Competitions is now live — comprehensive coverage of the Champions League, Europa League, and Conference League.",
    description: `## 2025-26 Topps UEFA Club Competitions

The full checklist for 2025-26 Topps UEFA Club Competitions is now live. This set covers all three UEFA club competitions: the Champions League, Europa League, and Conference League.`,
    tags: ["checklist"],
    setId: 36,
  },
  {
    id: "004-initial-launch",
    title: "Checklist2 Launched",
    date: "2026-03-09T22:15:00Z",
    summary: "Checklist2 is live — a sports card set explorer built for collectors and breakers, starting with NBA and expanding across sports.",
    description: `## Checklist2 Is Live

Checklist2 is a sports card checklist platform built for collectors and breakers. The initial launch covers the core infrastructure:

## Stack

- **Next.js 15** (App Router) with React Server Components
- **SQLite** via Drizzle ORM (better-sqlite3)
- **Tailwind CSS** with a custom dark-by-default theme
- Python parsers for converting raw checklists into structured database records

## Initial Data Model

- **Sets** — the parent card set (name, sport, season, league, tier)
- **Insert Sets** — sub-sets within a product (Base Set, autograph sets, inserts)
- **Parallels** — numbered or unlimited variants of each card
- **Players** — athletes scoped to each set
- **Player Appearances** — one row per card, linking player to insert set with card number, team, and rookie status

## What's Available on Day One

- Set detail pages with the full card list
- Player search within any set
- Rookie (RC) highlighting throughout`,
    tags: ["announcement", "feature"],
  },
];

export function getUpdateById(id: string): Update | undefined {
  return updates.find((u) => u.id === id);
}

export function getAdjacentUpdates(id: string): { prev: Update | null; next: Update | null } {
  const idx = updates.findIndex((u) => u.id === id);
  return {
    prev: idx > 0 ? updates[idx - 1] : null,         // newer
    next: idx < updates.length - 1 ? updates[idx + 1] : null, // older
  };
}
