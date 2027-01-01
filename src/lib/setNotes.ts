/**
 * Per-set custom copy (human-written), keyed by set slug.
 *
 * `about` renders as a paragraph under the "About This Set" header on the set
 * page's Overview tab, above the data-computed summary. `faq` entries are
 * appended to the generated Q&A and are included in the FAQPage JSON-LD, so the
 * visible Q&A and the structured data stay in sync.
 *
 * Everything the data can compute already lives in setSeo.ts; this file is only
 * for prose the data cannot derive. Keep it generic — any set may add an entry.
 */

export interface SetNote {
  about?: string;
  faq?: { q: string; a: string }[];
}

export const SET_NOTES: Record<string, SetNote> = {
  "2026-topps-star-wars-masterwork": {
    about:
      "Masterwork is Topps' premium Star Wars line, and the 2026 edition is a hit-driven release — two autographs in every master box — built around on-card autographs, prop relics and original art. A 100-card Characters base anchors it beneath a numbered parallel ladder that climbs from an unnumbered Blue up to a 1/1 Gold and printing plates, while the insert side leans on artwork: Cosmic Chronicles carries original paintings by Star Wars artist Traci Easterday, Sidekicks Special pairs characters in illustrations by Nick Oei, and Dark Lord traces Darth Maul across 28 cards, including moments from the animated “Maul – Shadow Lord.” New this year is Galactic Credits, autograph cards struck in Bronze, Silver and Gold-plated versions numbered /10, /5 and 1/1. Relics run from the Razor Crest to prop pieces out of “The Mandalorian and Grogu,” each with signed parallels, and the 96 on-card autographs bring first Star Wars signatures from Jeremy Allen White, Wanda Sykes and Danny Trejo alongside returning signers Mark Hamill, Hayden Christensen and Harrison Ford — plus multi-signed cards running 13 duos, 5 trios, 3 quads and a single ten-signature book card. Every sketch card is a one-of-one, drawn by 249 different artists. As Topps' premium Star Wars brand, Masterwork is known for heavier stock and framed, textured card types — canvas, wood and metal — stacking autographs, relics and artist work across the saga's heroes, villains and fan favorites.",
    faq: [
      { q: "When does 2026 Topps Star Wars Masterwork release?", a: "December 30, 2026." },
      {
        q: "What are the box types?",
        a: "One Hobby configuration built on master boxes: each master box holds 4 mini-boxes of 5 cards — 5 cards per pack, 4 packs per box, 8 boxes per case — and guarantees 2 autographs. Pack odds are quoted per mini-box.",
      },
      {
        q: "Has Topps published the odds?",
        a: "Yes. The full Hobby odds sheet is live across 96 parallels and 115 odds lines — base, inserts, autographs, relics and sketch cards. Still unpublished are the print runs for Base Blue, the Autograph Pen Relic and the Ultimate Autograph Book Card, along with the base-card and Galactic Credits Autographs odds lines, which the sheet does not print.",
      },
    ],
  },
  "2026-27-topps-chrome-basketball": {
    about:
      "Chrome is Topps' chromium flagship, and the 2026-27 basketball edition arrives mid-season with a 300-card base whose final fifty cards (251-300) are the rookie class, headlined by AJ Dybantsa. The base runs as three numbered groups — Base Cards I, II and III — shadowed by two variation sets that reuse the base numbers. Autographs are the heart of the product, spread across rookies, veterans and legends and led by Topps Chrome Autographs, with Chromographs, Hardlines, Vapor Ink and the rookie-only Future Stars, Next Stop Signatures and Topps Rookie Signatures alongside. Gold Logoman cards of Shai Gilgeous-Alexander, Victor Wembanyama and Cooper Flagg sit at the top of the chase. Short-print inserts include Kaiju — new to basketball — along with Ultra Violet, Glass Canvas and Helix, and the set revives the 1996-97 Topps Chrome design through retro cards and buyback autographs. Ten Phil Knight autographs round out the oddities. Parallels and pack odds have not been published yet.",
    faq: [
      { q: "When does 2026-27 Topps Chrome Basketball release?", a: "January 28, 2027." },
      {
        q: "What are the box types?",
        a: "Three: Hobby (20 packs of 4, 1 autograph per box), Jumbo (12 packs of 11, 2 autographs per box) and First Day Issue (12 packs of 11, 3 autographs per box — 1 FDI autograph plus 2 more, with 2 FDI Refractor parallels). No MSRP has been announced, and parallels and pack odds have not been published yet.",
      },
      {
        q: "How does the set tie back to 1996-97 Topps Chrome?",
        a: "Two ways: a 10-card 1996-97 Topps Chrome Retro insert that revives the original design, and 1996-97 Topps Chrome Retro Buyback Autographs — original cards signed and re-released, keeping their 1996-97 card numbers.",
      },
    ],
  },
  "2026-topps-finest-football": {
    about:
      "Finest is Topps' chromium football set, and the 2026 edition is built on a 350-card base split across four rarity tiers — Common, Uncommon, Rare and Super Rare. The same 45 rookies appear in each of the first three tiers, and 24 of them carry into Super Rare. Seventeen insert sets round out the chase, from Arrivals and Finest Phenoms to Finest Futures, The Man and Landmark Metal Series. Signatures run across nine autograph sets, including Rookie Autographs, Greats Autographs, the player-and-fan Gustographs, and Finest Fans — celebrity fans from wrestling, baseball, basketball and music signing with their favourite NFL team — plus the on-card, patch-backed Finest Rookie Patch Autographs. Parallels and pack odds have not been published yet.",
    faq: [
      { q: "When does 2026 Topps Finest Football release?", a: "January 22, 2027." },
      {
        q: "What are the box types?",
        a: "Four: Hobby (6 packs of 10, 2 autographs per box, MSRP $449.99), First Day Issue (6 packs of 10, 3 autographs per box), Mega (8 packs of 6, MSRP $74.99) and Breaker's Delight (configuration to be announced).",
      },
      {
        q: "Who are the Finest Fans?",
        a: "Nine celebrity fans from outside football — including Ken Griffey Jr., Bobby Witt Jr., Carmelo Anthony, Luke Combs, Seth Rollins, The Miz, Booker T, Bayley and Stacy Keibler — each signing an autograph shown with an NFL team.",
      },
    ],
  },
  "2026-topps-mls-black-and-white-soccer": {
    about:
      "Black and White has been a Topps.com exclusive since 2018, and 2026 is the first year the brand covers two leagues — the baseball edition and this, its first Major League Soccer release. Like its sibling it is a photography set printed in black and white, where the only colour on a card comes from its parallels, a ladder that ends at the rarest tier of all, Full Color. An 80-card base set mixes current MLS players, rookies and league greats in their period kits, joined by Global Impact — whose parallels are rendered in each player's national flag colours — along with Developmental, Golden Hour and Flashpoint inserts. Signatures come as on-card autographed versions of the base, Global Impact and Developmental cards. Print runs for the numbered parallels have not been published.",
    faq: [
      { q: "When does 2026 Topps MLS Black and White Soccer release?", a: "December 28, 2026." },
      {
        q: "What are the box types?",
        a: "One Hobby box: 8 packs of 6, with 1 autograph and 4 numbered parallels per box.",
      },
      {
        q: "What is the rarest parallel?",
        a: "Full Color — in a set printed in black and white, a card rendered in full colour is the top of the parallel ladder (Base Full Color falls around 1:516). Global Impact parallels are instead coloured in each player's national flag colours.",
      },
    ],
  },
  "2026-bowman-draft-baseball": {
    about:
      "Bowman Draft closes the prospecting year: the first cards of the 2026 draft class in their pro uniforms, lined up alongside the rest of the game's top prospects. The 200-card base set is printed on both paper and Chrome stock, and the Chrome Prospect Autographs — in their standard, Gold Ink and PackFractor variations — are the chase. Returning inserts Crystallized, Bowman Spotlights and Final Draft are joined by the new Uncharted Skies and Blast Radius. Dream Draft Picks returns too, though Topps has not yet published its checklist. New this year is a one-autograph Hobby box, the first time Bowman Draft has offered a Hobby format (earlier years were Jumbo and Super Jumbo); the three-autograph Jumbo box continues. Pack odds have not been published.",
    faq: [
      { q: "When does 2026 Bowman Draft Baseball release?", a: "January 13, 2027." },
      {
        q: "What are the box types?",
        a: "Hobby (20 packs of 8, 1 autograph per box, presale $239.99) and Jumbo (12 packs of 24, 3 autographs per box, presale $539.99). A Mega box is also planned; its configuration has not been announced. This is the first year Bowman Draft has a Hobby box.",
      },
      {
        q: "What is the chase?",
        a: "The Chrome Prospect Autographs — the on-card prospect signatures that run through the standard, Gold Ink (/15) and PackFractor (/89) variations, topped by one-of-one Superfractors and Printing Plates.",
      },
    ],
  },
  "2026-topps-black-and-white-baseball": {
    about:
      "Black and White is a photography set printed, as the name says, in black and white — the only colour on a card comes from its parallels, which climb a ladder from Green through Yellow, Negative, Blue, Purple, Red and Orange to the rarest tier of all, Full Color. The 120-card base set is joined by short-print and super-short-print image variations (SP and SSP, numbered to the player's base card), and the insert lineup is named for the language of the camera: Developmental, Shutter Speed, Frame Rate, Depth of Field, Golden Hour, Flashpoint and the Mega-exclusive Vintage Vantage. Signatures come two ways — seventy Sticker Autographs found in every box format, and ten On-Card Autographs available only in Hobby. The set is sold as Hobby and as Mega / Hobby Lite boxes. The only published print run is Golden Hour, numbered to 50.",
    faq: [
      { q: "When does 2026 Topps Black and White Baseball release?", a: "December 23, 2026." },
      {
        q: "What are the box types?",
        a: "Two: Hobby (10 packs of 8, with 1 autograph, 5 numbered parallels of /99 or less and 14 inserts or short prints per box) and a Mega box also sold as Hobby Lite (3 packs of 8).",
      },
      {
        q: "What is the rarest parallel?",
        a: "Full Color — in a set printed in black and white, a card rendered in full colour is the top of the parallel ladder (Base Full Color falls around 1:740 in Hobby).",
      },
    ],
  },
  "2026-topps-stadium-club-baseball": {
    about:
      "Stadium Club has been baseball's photography-first set since 1991, built on full-bleed, borderless images that put the shot ahead of the design. The 2026 release keeps that formula: a 300-card base set, every card backed by a full Chrome variation that mirrors it number for number, plus a short Design Variation. The insert lineup leans on the brand's signatures — Beam Team, Savage Sluggers and Club Kings — alongside the die-cut Triumvirates team trios and photo-driven runs like Focus Frame, Say Cheese and Stadium Lights. On-card autographs run deep, headlined by the new Road to 3000 Autographs, which pairs Clayton Kershaw with fourteen catchers from his climb to 3,000 strikeouts, and the Cosigners dual signatures. Parallels and pack odds have not been published.",
    faq: [
      { q: "When does 2026 Topps Stadium Club Baseball release?", a: "January 13, 2027." },
      {
        q: "What are the box types?",
        a: "Three: Hobby (16 packs of 8, 1 autograph per box, presale $119.99), Mega (10 packs of 10, 100 cards, presale $49.99) and Value Blaster (6 packs of 10, 60 cards, presale $24.99).",
      },
      {
        q: "What is Road to 3000 Autographs?",
        a: "A 14-card dual-autograph insert pairing Clayton Kershaw with fourteen catchers from his run to 3,000 career strikeouts; Kershaw signs all fourteen.",
      },
    ],
  },
  "2026-topps-carbon-formula-1": {
    about:
      "Carbon is a hit-driven, one-pack product: a single five-card pack per box, and every box delivers an autograph, a relic and a numbered parallel. The foundation is a 50-card base set split across two designs — Base Cards I and Base Cards II — covering the 2026 grid alongside six Formula 1 legends, each backed by a Carbon Fiber parallel ladder that climbs from Green through Purple, Gold, White, Orange, Black & White, Atomic Black and Red to a one-of-one SuperFractor. Above the base sit the Carbon Exposure and Carbonized inserts and a deep signature lineup: Carbon Autographs in two series, the Carbon Bonds dual autographs, Carbon White and Gold Signatures numbered to 10 and the on-card Carbon Moments Autograph Inscriptions numbered to just 3. The relic cards run from Bodywork Relics and the Carbon Cuts, Carbon Premier Patches and Triple Headers through to the autograph relics — Bodywork Autograph Relics numbered to 5, Carbon Autograph Relics to 30 and the Carbon Dual Relic Autographs. The scarcest cards in the set are the Bodywork Relics and Bodywork Autograph Relics at /5 and the Carbon Moments inscriptions at /3. The set releases December 10, 2026.",
    faq: [
      { q: "When does 2026 Topps Carbon Formula 1 release?", a: "December 10, 2026." },
      {
        q: "How is a Carbon box configured?",
        a: "Hobby only: one five-card pack per box, five boxes per case. Every box guarantees one autograph, one relic and one numbered parallel.",
      },
      {
        q: "What are the rarest cards in the set?",
        a: "The Bodywork Relics and Bodywork Autograph Relics are numbered to 5 and the Carbon Moments Autograph Inscriptions to 3; every subset also carries a one-of-one SuperFractor parallel.",
      },
    ],
  },
  "2025-26-topps-merlin-uefa-club-competitions": {
    about:
      "Merlin was the sticker brand that defined European football collecting in the 1990s, and this release brings the name back on Chrome card stock. The foundation is a 200-card base set, roughly a third of it rookies, with a refractor ladder that runs from unnumbered up to a one-of-one SuperFractor; Hobby boxes carry the Mojo parallels and Value Blasters the Mini-Diamonds. Above the base sit the set's scarce chase cards: the painterly Renaissance insert and its Stained Glass version, where every card is a one-of-one, alongside The Shiny and a Merlin's 1996 30th Anniversary Card that nods to the brand's origins. Autographs are deep, from the main Autograph Cards run to Mystic Nights, Ageless Alchemy and the Superpowered Synergies dual signatures. Each box type opens its own door: Hobby holds Merlin's Match Ball Signatures, The Grail and the Mojo parallels; Breaker Delight carries Merlin's Gold Autographs and the Geometric autograph parallels; Master & Apprentice is built around Merlin's Masters, Merlin's Apprentices and their dual autographs; and Value Blaster is where Merlin's Gamers and the Mini-Diamond parallels live. Pack odds have not been published.",
  },
  "2026-topps-chrome-update-series-baseball": {
    about:
      "Chrome Update closes out the 2026 Topps Chrome baseball year with late-season debuts, traded players in their new uniforms and the moments that shaped the season. The 200-card base set is more than half rookies and comes with a deep run of Refractor parallels, many of them tied to one box type. The headline cards are the MLB Rookie Debut Patch Autographs: 197 one-of-one redemption cards, each pairing a rookie's signature with the MLB Debut patch he wore in his first big-league game. Around them are 15 more autograph sets, including dual and triple autographs and the Rookie Lava Lamp Autographs, plus 23 inserts. Alter Ego Super Heroes returns with comic-book versions of the game's stars, Major League Minis shrinks players against full-size ballpark scenes, and Glass Canvas is new and found only in retail boxes. Mickey & Friends continues with Goofy, Mickey Mouse and Donald Duck in each club's away jersey.",
    faq: [
      { q: "When did 2026 Topps Chrome Update Series Baseball release?", a: "December 10, 2026." },
      {
        q: "What are the box types?",
        a: "Six: Hobby (20 packs of 4 cards, 1 autograph), Jumbo (12 packs of 11, 2 autographs), First Day Issue Jumbo (12 packs of 11, 3 autographs including one Molten Mercury autograph, plus 2 Molten Mercury parallels), Breaker Delight (one 12-card pack, 2 autographs), Mega (6 packs of 7) and Value Blaster (7 packs of 4).",
      },
      {
        q: "What is a Rookie Debut Patch Autograph?",
        a: "A one-of-one card signed by a rookie and carrying the MLB Debut patch from the jersey he wore in his first Major League game. There are 197 in this set, issued as redemptions, at 1:27,376 Hobby packs and 1:895 Breaker Delight packs.",
      },
      {
        q: "How many cards are in the set?",
        a: "1,594 cards across 45 subsets: a 200-card base set, five base variation sets, 23 inserts and 16 autograph sets.",
      },
      {
        q: "Which parallels are exclusive to one box type?",
        a: "Prism and Negative Refractors are Hobby only, Molten Mercury is First Day Issue only, Wave Refractors are Jumbo and First Day Issue, Geometric Refractors are Breaker Delight, X-Fractors are Mega, and RayWave, Red, White & Blue and Baseball Seams Refractors are Value Blaster.",
      },
      {
        q: "Which inserts are retail only?",
        a: "Celebracion, Chromatic Cornerstones, Glass Canvas, Paradox, Past to Present, Rivalries Away, Vibin and the Lightboard Logo variations are found only in Mega and Value Blaster boxes.",
      },
      {
        q: "What are the hardest cards to pull?",
        a: "Outside the one-of-one Debut Patches, the super short prints: the All Star Game and Rookie SSP variations at 1:5,214 Hobby packs, Helix at 1:10,577 and Topps Chrome Expose at 1:14,937.",
      },
    ],
  },
  "2026-topps-t205-baseball": {
    about:
      "T205 is Topps' tribute to the 1911 gold border tobacco cards, back for a second year after its 2025 revival. Cards are printed in the small tobacco-era size with period-style artwork, and the 300-player base set mixes current stars, 54 rookies and legends from Babe Ruth and Ty Cobb to Derek Jeter and Ichiro. Each base card comes in 12 advertising-back parallels named for the old tobacco brands, such as Piedmont, Sweet Caporal and Polar Bear. New this year are Backward Hat variations, alongside City Connection, No Cap and full-set Design variations. Inserts include the T80 Rookie Series, a Pitch Grips set that illustrates ten pitches, and a five-card Cy Young set marking milestones in his career. On-card autographs cover 114 players at one per master box, and a single Amundsen's South Pole Expedition card is the set's super short print.",
    faq: [
      { q: "When does 2026 Topps T205 Baseball release?", a: "January 7, 2027." },
      {
        q: "How is the product boxed?",
        a: "A master box holds four mini boxes, each with four packs of ten cards, and a case holds four master boxes. One autograph is guaranteed per master box. Topps priced the master box at $219.99 and the case at $879.99.",
      },
      {
        q: "How many cards are in the base set?",
        a: "300 players, including 54 rookies. Every base card also has a Design Variation.",
      },
      {
        q: "What are the parallels?",
        a: "Twelve advertising-back parallels on the base set: Piedmont Back, Sweet Caporal, Sovereign, Polar Bear, Cycle, American Beauty, Broad Leaf, Drum, Gold Leaf, Blank Back, Wood Stock and Cy Young. Topps has not published print runs for them.",
      },
      {
        q: "What variations are there?",
        a: "Backward Hat (10 players), City Connection (20), No Cap (15) and a Design Variation of all 300 base cards.",
      },
      {
        q: "Who signed the autographs?",
        a: "114 players have on-card autographs, among them Shohei Ohtani, Aaron Judge, Derek Jeter, Mike Trout, Sandy Koufax and Nolan Ryan.",
      },
      {
        q: "Are the cards numbered?",
        a: "Topps' checklist lists cards by player and team without card numbers.",
      },
      {
        q: "Have pack odds been published?",
        a: "Not yet. This page will be updated when Topps releases them.",
      },
    ],
  },
  "2026-topps-museum-collection-world-baseball-classic": {
    about:
      "Museum Collection World Baseball Classic brings Topps' premium Museum Collection format to national teams. A hobby box is a single eight-card pack with two autographs and one relic. The 100-card base set covers players from 20 countries, with the United States, Japan, the Dominican Republic and Venezuela the most represented, and Shohei Ohtani, Aaron Judge, Juan Soto and Paul Skenes appear throughout the checklist. Autographs are signed on the card and come in several forms: Archival Autographs, Atelier book cards that open like a booklet, and Nameplate Patch book autographs that pair a signature with a nameplate patch. The memorabilia side includes Meaningful Material Relics with game-worn jersey swatches and WBC Base Relic cards holding pieces of game-used bases. The ten-card Home Field insert is one of the rarer pulls and shows players in their national colours. Topps has not yet published the parallels or pack odds.",
    faq: [
      {
        q: "When does 2026 Topps Museum Collection World Baseball Classic release?",
        a: "January 6, 2027.",
      },
      {
        q: "What is in a hobby box?",
        a: "One pack of eight cards with two autographs and one relic guaranteed. A case holds eight boxes. Topps priced the box at $439.99.",
      },
      {
        q: "How many cards are in the set?",
        a: "479 cards across 10 subsets: 100 base cards, 204 autograph cards, 165 relic cards and a 10-card Home Field insert.",
      },
      {
        q: "Which countries are included?",
        a: "Twenty: the United States, Japan, the Dominican Republic, Venezuela, Italy, Mexico, Canada, the Netherlands, Korea, Puerto Rico, Great Britain, Australia, Israel, Colombia, Chinese Taipei, Panama, Nicaragua, Brazil, Cuba and Czechia.",
      },
      {
        q: "What are the booklet cards?",
        a: "Two autograph sets use a booklet format: Atelier Autographed Book Card (39 cards) and Nameplate Patch Relic Book Autographs (45 cards), which adds a nameplate patch.",
      },
      {
        q: "What memorabilia is in the relic cards?",
        a: "Meaningful Material Relics hold game-worn jersey swatches, and WBC Base Relic cards hold pieces of game-used bases.",
      },
      {
        q: "Are there dual autographs?",
        a: "Yes. Dual Player Signature Swatches Relic Autographs has 19 cards, including Shohei Ohtani with Aaron Judge and Shohei Ohtani with Munetaka Murakami.",
      },
      {
        q: "Have pack odds and parallels been published?",
        a: "Not yet. This page will be updated when Topps releases them.",
      },
    ],
  },
  "2025-26-topps-five-star-basketball": {
    about:
      "Five Star is Topps' all-autograph premium basketball release. Each hobby box holds a single six-card pack with five autographs, and every card is serial numbered. The 100-card base set is itself a Gold version numbered to 50, mixing current stars, 20 rookies from the 2025 draft class and ten legends. Sixteen autograph subsets make up the rest of the checklist, from Five Star Autographs and Five Star Rookie Autographs (both numbered to 199) to dual-signed Golden Graphs and Silver Signatures, the one-of-one Quotable inscriptions, and two five-swatch relic autograph subsets. Cooper Flagg, Dylan Harper, Kon Knueppel and Ace Bailey lead the rookie signers.",
    faq: [
      {
        q: "When did 2025-26 Topps Five Star Basketball release?",
        a: "November 24, 2026.",
      },
      {
        q: "What is in a hobby box?",
        a: "One pack of six cards with five autographs guaranteed. A case holds three boxes.",
      },
      {
        q: "How many cards are in the set?",
        a: "587 cards across 17 subsets: 100 base cards and 487 autograph cards, including 23 dual autographs.",
      },
      {
        q: "Is every card numbered?",
        a: "Topps describes the product as fully numbered. Base cards are numbered to 50, with parallels to 25, 15, 10, 8, 5 and 1. Print runs for Golden Graphs, Dual Golden Graphs and Welcome to the Club have not been published.",
      },
      {
        q: "What are the hardest cards to pull?",
        a: "Welcome to the Club dual autographs at 1:1,511 packs, the Star Scripts FoilFractor at 1:814, and the one-of-one Quotable autographs at 1:661.",
      },
      {
        q: "Which rookies have autographs?",
        a: "All 40 rookies on the checklist have autographs, and 20 of them also have base cards. The class is led by Cooper Flagg, Dylan Harper, Kon Knueppel, Ace Bailey and Egor Dëmin.",
      },
    ],
  },
  "2026-topps-chrome-marvel-studios": {
    about:
      "Topps Chrome Marvel Studios returns for 2026 with Avengers: Doomsday at its center. The 200-card base set runs from Iron Man through Doomsday and marks 17 trading card debuts, including the live-action Doctor Doom. Inserts cover Road to Doomsday, Marvel Zombies, Wonder Man, Daredevil: Born Again Season 2, X-Men '97 Season 2 and The Punisher: One Last Kill, alongside On Your Left, Shield-Tek, Marvel Murals and Reflections. More than 160 actors signed for the set across single, dual, trio and quad autographs, Power Cosmic on-card autographs and four one-of-one Actors Notes duals. Hobby boxes can also hold a Doom Pack, a separate pack with its own 30-card checklist, autographs and sketch cards.",
    faq: [
      {
        q: "When does 2026 Topps Chrome Marvel Studios release?",
        a: "December 23, 2026.",
      },
      {
        q: "How many cards are in the set?",
        a: "878 cards across 32 subsets: 200 base, 238 insert cards, 306 autograph cards and sketch cards from 128 artists.",
      },
      {
        q: "What is in each box?",
        a: "Hobby boxes have 10 packs of 8 cards, 8 boxes to a case. Value Blaster boxes have 4 packs of 8 cards with 4 RayWave parallels per box. Breaker Delight configuration has not been announced.",
      },
      {
        q: "What are Doom Packs?",
        a: "Hobby-exclusive packs with their own 30-card Doom Packs checklist, autograph versions of 27 of those cards, and Doom Sketch Cards. Topps says every Doom Pack contains an autograph. The odds sheet lists what falls inside a Doom Pack but not how often a Doom Pack appears in a box.",
      },
      {
        q: "What are the rarest cards?",
        a: "The Celestial Arrival Gold and the Doom Mask Shadowbox SuperFractor are each listed at 1:503,680 Hobby packs. The four Actors Notes dual autographs are one-of-ones at 1:125,920.",
      },
      {
        q: "Which parallels are exclusive to one box type?",
        a: "Sky Blue, Green, Purple and Gold RayWave refractors are found only in Value Blaster boxes. Green, Orange, Black and Red Geometric parallels are found only in Breaker Delight boxes.",
      },
    ],
  },
  "2026-topps-gilded-collection-baseball": {
    about:
      "Gilded Collection is Topps' gold-themed premium baseball release. The 2026 edition has a 200-card chrome base set mixing current stars, the rookie class and legends, with every base card numbered to 99 and six rarer refractor parallels down to a one-of-one SuperFractor. Inserts are Gold Regalia (100 cards), Gold Storm (25) and Statuesque (4), which pictures player statues that stand outside MLB ballparks. New this year is 24K, a 24-card insert where every card is a one-of-one made of gold. Hobby boxes hold two packs of four cards and guarantee two autographs. Seven autograph subsets cover 207 cards, led by Topps Chrome Gold Autographs (67) and two Hall of Fame programs, plus the new Gilded Ink, signed in gold ink.",
    faq: [
      {
        q: "When does 2026 Topps Gilded Collection Baseball release?",
        a: "December 25, 2026.",
      },
      {
        q: "How many cards are in the set?",
        a: "The checklist has 560 cards across 12 subsets: 200 base, 153 inserts and 207 autographs.",
      },
      {
        q: "What is the 24K insert?",
        a: "A new 24-card insert for 2026. Topps describes each card as a one-of-one made of gold.",
      },
      {
        q: "What is in a hobby box?",
        a: "Two packs of four cards, with two autographs guaranteed per box. A case holds four boxes.",
      },
      {
        q: "Is every card numbered?",
        a: "Nearly. Base cards are numbered to 99, Gold Regalia to 79, Gold Storm to 26, and the autographs to 199, 99 or 25 depending on the subset. Only the four-card Statuesque insert is unnumbered in its standard version.",
      },
      {
        q: "What are the pack odds for 2026 Topps Gilded Collection Baseball?",
        a: "Topps published hobby odds on November 23, 2026. Base cards fall 1:2 packs and Topps Chrome Gold Autographs 1:6. The rarest listed cards are the Gold Framed Hall of Famers Plaque Autographs Platinum at 1:7,796 packs, the Statuesque Gold Variation at 1:6,237 and the Cast in Gold SuperFractor autograph at 1:5,197. The 24K gold one-of-ones fall 1:1,299 packs.",
      },
    ],
  },
  "2026-topps-chrome-football": {
    about:
      "2026 Topps Chrome Football is the flagship chrome release for the NFL: a 400-card base set with 100 rookies from the 2026 draft class, including Fernando Mendoza, Jeremiyah Love, Carnell Tate, Jordyn Tyson and Caleb Downs. Each box type has its own refractor family, from Prism in Hobby and Wave in Jumbo to Geometric in Breaker Delight, RayWave and Football Leather in Value Blasters, Pulsar in Hangers and X-Fractors in Megas. Short-print inserts Kaiju, Helix, Ultra Violet, Tecmo and Game Genies return, joined by Glass Canvas, Madden 99 Club and Super Bowl at Night. Autographs include 1/1 Prem1ere Patch Autographs from the 2023 and 2024 rookie classes and NFL Honors Gold Shield Autographs.",
    faq: [
      {
        q: "When does 2026 Topps Chrome Football release?",
        a: "Hobby and retail formats release November 18, 2026. First Day Issue boxes released November 13, 2026, and Mega boxes follow on December 2, 2026.",
      },
      {
        q: "How many autographs are in a 2026 Topps Chrome Football box?",
        a: "A Hobby box has 1 autograph. A Jumbo box has 2. A First Day Issue Jumbo box has 3, one of them a Molten Mercury autograph. A Breaker Delight box has 2, one of them a Geometric autograph. Mega, Value Blaster and Hanger boxes have no guaranteed autograph.",
      },
      {
        q: "Which parallels are exclusive to each 2026 Topps Chrome Football box?",
        a: "Prism Refractors are Hobby only. Molten Mercury /11 is First Day Issue only. Wave Refractors are in Jumbo and First Day Issue. Geometric Refractors are Breaker Delight only. RayWave, Red White & Blue and Football Leather are Value Blaster only. Pulsar Refractors are Hanger only. X-Fractors are Mega only. LogoFractors are in Fanatics boxes.",
      },
      {
        q: "What are the rarest cards in 2026 Topps Chrome Football?",
        a: "The Gold Shield Dual Autograph of Josh Allen and Matthew Stafford is a 1/1 at 1:9,717,960 Hobby packs. The Lombardi Trophy SuperFractor is a Hobby-only 1/1 at 1:2,776,560 packs, and the 2023 and 2024 Prem1ere Patch Autographs are all 1/1s.",
      },
    ],
  },
  "2026-topps-composite-formula-1": {
    about:
      "2026 Topps Composite Formula 1 puts seven Topps brands into one F1 release: Paddock Pass, Chrome Black, Allen & Ginter, Cosmic Chrome, Midnight, Heritage and Resurgence each contribute their own design across a 225-card base set. The checklist covers all 22 current drivers, including rookie Arvid Lindblad, along with team principals and legends from Fangio to Räikkönen. The Allen & Ginter section adds circuit landmarks and two paddock animals, Gary the Groundhog and Lionel the Lizard, and The Grail continues with three new cards. Each brand carries its own parallel rainbow — numbered tiers down to one-of-one SuperFractors and FoilFractors alongside unnumbered Refractors — and Topps has published the full pack odds for both the Hobby and Value Blaster boxes. The set releases December 29, 2026.",
    faq: [
      {
        q: "What comes in a 2026 Topps Composite Formula 1 box?",
        a: "A Hobby box has 20 packs of 8 cards with 4 numbered parallels, 12 inserts and 36 Chrome cards; a case holds 12 boxes. A Value Blaster box has 5 packs of 8 cards with 6 inserts and 7 Chrome cards.",
      },
      {
        q: "Which brands are in Topps Composite Formula 1?",
        a: "The base set is built from Paddock Pass, Chrome Black, Allen & Ginter, Cosmic Chrome, Midnight, World on Wheels and Resurgence designs, with Heritage represented in the F1 Flashbacks insert.",
      },
      {
        q: "What is exclusive to Value Blaster boxes?",
        a: "Topps lists Base Chrome Resurgence Purple & Yellow Static and Sky Blue & Pink Shock parallels as Value Box exclusives.",
      },
      {
        q: "What autographs and relics are in Topps Composite Formula 1?",
        a: "Autographs come in Paddock Pass, Chrome Black, Allen & Ginter and Gilded designs. Composite Swatch Autographs combine a signature and a relic, and there are four relic sets: Allen & Ginter Relics, Push the Limits, Top Crop and the jumbo Grand Slam Relics.",
      },
      {
        q: "Are parallels and pack odds available for 2026 Topps Composite Formula 1?",
        a: "Yes. Topps has published the full odds sheet: 180 parallels across the Chrome, autograph and relic card types, numbered down to one-of-one SuperFractors, with per-pack odds for both the Hobby and Value Blaster boxes.",
      },
    ],
  },
  "2026-topps-pro-debut-baseball": {
    about:
      "2026 Topps Pro Debut Baseball is the official Minor League Baseball release in the Topps line: a 200-card base set of prospects pictured with their minor-league clubs, each with a Chrome version that falls six per pack. Arizona Fall League Stars, Pipeline Pairings and Pro Debut Gamers are new inserts this year, joining Stars of MiLB and Ballpark Promos. Future Cornerstones, Dual and Triple Autographs and Jumbo Autograph Relics return, and every Hobby Jumbo box carries four autographs.",
    faq: [
      {
        q: "What comes in a 2026 Topps Pro Debut Baseball box?",
        a: "A Hobby Jumbo box has 6 packs of 24 cards and 4 autographs. Each pack averages six Base Chrome cards. A case holds 8 boxes.",
      },
      {
        q: "Are there rookie cards in Topps Pro Debut?",
        a: "No. Pro Debut pictures prospects with their Minor League Baseball clubs before they reach the majors, so the cards carry no RC designation.",
      },
      {
        q: "What is new in 2026 Topps Pro Debut Baseball?",
        a: "Three inserts are new: 2025 Arizona Fall League Stars, Pipeline Pairings and Pro Debut Gamers. Stars of MiLB, Ballpark Promos, Future Cornerstones autographs, Dual and Triple Autographs and Jumbo Autograph Relics return.",
      },
      {
        q: "What are the rarest cards in 2026 Topps Pro Debut Baseball?",
        a: "By published odds, the Triple Autographs FoilFractor 1/1 (1:34,888 packs) and Dual Autographs FoilFractor 1/1 (1:32,562) are the hardest pulls, followed by the 2025 Arizona Fall League Stars Autographs FoilFractor 1/1 (1:28,731).",
      },
    ],
  },
  "2025-26-topps-x-bob-ross-the-joy-of-basketball": {
    about:
      "2025-26 Topps x Bob Ross The Joy of Basketball is the first Bob Ross collaboration in basketball cards: 105 current stars, rookies and Hall of Famers set against Ross's painted landscapes. The rookie class includes Cooper Flagg, Kon Knueppel and Dylan Harper, alongside LeBron James, Stephen Curry and Victor Wembanyama and legends such as Bill Russell, Oscar Robertson and Walt Frazier. Parallels are named for Ross's paint colors, from Sap Green to the 1-of-1 Midnight Black. Hobby Collector's Boxes also hold the short prints: Beauty is Everywhere, Peapod the Squirrel, and a Bob Ross card at 1:164 packs.",
    faq: [
      {
        q: "What comes in a Topps x Bob Ross The Joy of Basketball box?",
        a: "A Hobby Collector's Box has 8 packs of 8 cards with 1 autograph, 4 numbered parallels, 2 inserts and 1 SP or SSP variation. A Happy Little Box is a single 8-card pack; inserts fall 1:2 packs, the exclusive Easel parallel 1:4, a numbered parallel 1:3 and autographs 1:15.",
      },
      {
        q: "Which cards are only in Hobby Collector's Boxes?",
        a: "Beauty is Everywhere SP (1:11 packs), Peapod the Squirrel SP (1:41) and the Bob Ross Topps SSP (1:164) are found only in Hobby Collector's Boxes. The Easel parallel is found only in Happy Little Boxes.",
      },
      {
        q: "Are the autographs on-card or sticker?",
        a: "Both exist. Most autograph parallels are sticker autographs. On-card versions exist in Alizarin Crimson, Bright Red and Midnight Black and are far rarer, from 1:6,400 Hobby packs. Topps has not said which players signed on-card.",
      },
      {
        q: "Who are the rookies in Topps x Bob Ross The Joy of Basketball?",
        a: "Sixteen rookies are in the base set, cards 53 to 68, including Cooper Flagg, Kon Knueppel, Dylan Harper, Ace Bailey, VJ Edgecombe and Derik Queen.",
      },
    ],
  },
  "2026-topps-royalty-tennis": {
    about:
      "2026 Topps Royalty Tennis is the premium, hit-driven end of the Topps tennis line: one 10-card pack per box with six autographs, every base card numbered to 99, and a checklist that runs from current champions and rising players to legends like Nadal, Graf, Agassi and Borg. Memorabilia is the centerpiece. Racket Knob Relics and Racket Knob Autographs return as 1/1s built around the butt cap of a player's racket, The Grip and Superior Relic Signatures are back, and On-Court Shoe Relics are new for 2026 with pieces of match-used shoes. Dual, Triple and Quad autographs round out the signature content.",
    faq: [
      {
        q: "How much does a 2026 Topps Royalty Tennis hobby box cost?",
        a: "Topps opened presales on October 13, 2026 through an EQL raffle at $579.99 per hobby box. Release-day pricing on November 13, 2026 was $599.99.",
      },
      {
        q: "What is new in 2026 Topps Royalty Tennis?",
        a: "On-Court Shoe Relics are new for 2026, featuring match-used shoe pieces numbered to 5 with Brand Logo and Tongue Logo 1/1 versions. Racket Knob Relics, Racket Knob Autographs, The Grip and Superior Relic Signatures return.",
      },
      {
        q: "What are Racket Knob cards in Topps Royalty Tennis?",
        a: "Racket Knob Relics (81 cards) and Racket Knob Autographs (83 cards) each embed the knob from a player's racket. Every card is a 1/1; hobby odds are 1:149 and 1:145 packs.",
      },
    ],
  },
  "2026-topps-royalty-wwe": {
    about:
      "Royalty is Topps' top-end WWE release, built almost entirely around autographs and memorabilia. A hobby box is a single ten-card pack with six autographs and two relics, and nearly every card is serial numbered. The 100-card base set is numbered to 99 and mixes current Raw, SmackDown and NXT talent with legends such as Undertaker, The Rock and \"Stone Cold\" Steve Austin. Around it sit 30 autograph subsets, including dual, triple and four-signature cards, WrestleMania and USA 250 patch autograph redemptions that are each one of one, and a 21-card Welcome to the Club set pairing John Cena with fellow Grand Slam Champions. Seven anniversary autograph subsets mark career milestones for Steve Austin, The Rock, CM Punk, the Dudley Boyz, the nWo, Lita and Trish Stratus.",
    faq: [
      {
        q: "When did 2026 Topps Royalty WWE release?",
        a: "December 4, 2026.",
      },
      {
        q: "What is in a hobby box?",
        a: "One pack of ten cards with six autographs and two relics guaranteed. A case holds four boxes. Topps priced the box at $899.99 at release.",
      },
      {
        q: "How many cards are in the set?",
        a: "878 cards across 39 subsets: 100 base cards, 648 autograph cards (320 of them autograph relics) and 130 relic cards. The checklist for the Liquid Silver insert has not been published yet.",
      },
      {
        q: "Is every card numbered?",
        a: "Almost. Base cards are numbered to 99 with parallels to 75, 50, 25, 10, 5 and 1. Topps has not published print runs for the base versions of Authentic Footwear Relic Autographs, The Phenomenal One Relics and Best in the World Relics.",
      },
      {
        q: "What are the hardest cards to pull?",
        a: "The Fatal 4 Way Autographs Platinum and the Liquid Gold parallel at 1:2,014 packs, followed by several Platinum one of ones at 1:1,007.",
      },
      {
        q: "Which rookies are in the set?",
        a: "Eleven: Joe Hendry, Lainey Reid, Shiloh Hill, Skylar Raye, Jasper Troy, Talla Tonga, Osiris Griffin, Cutler James, Saquon Shugars, Kale Dixon and Uriah Connors. Nine have base cards and all eleven have autographs.",
      },
    ],
  },
  "2026-bowman-u-signature-football": {
    about:
      "Bowman U Signature is an autograph-led college football release. A hobby box holds six packs of five cards with six autographs, one per pack on average, and a Mega box offers the same 30 cards without a guaranteed hit. The 100-card base set covers current college players, led by Arch Manning, Bryce Underwood, CJ Carr and Dante Moore, with 13 parallels down to a one of one. A 27-card Legends Short Prints set shows stars such as Tom Brady, Peyton Manning and Barry Sanders in their college uniforms. The main autograph set, Bowman U Signatures, runs to 192 players, and it is joined by chrome autograph variations, Heisman winner autographs, relic autographs and a small Fan Autographs set signed by well-known supporters. The rarest card is a single Tom Brady tribute relic autograph with five versions numbered from five down to one.",
    faq: [
      {
        q: "When did 2026 Bowman U Signature Football release?",
        a: "December 4, 2026.",
      },
      {
        q: "What is in a hobby box?",
        a: "Six packs of five cards with six autographs guaranteed. A case holds eight boxes. Topps priced the hobby box at $379.99 at release.",
      },
      {
        q: "What is in a Mega box?",
        a: "Six packs of five cards, 30 cards in all, with no guaranteed autograph. A case holds 20 boxes. The Red, White & Blue base parallel is found only in Mega boxes, at about one in three packs.",
      },
      {
        q: "How many cards are in the set?",
        a: "585 cards across 15 subsets: 100 base cards, 27 Legends Short Prints, 123 insert cards and 335 autograph cards, 49 of which are relic autographs.",
      },
      {
        q: "What are the base parallels?",
        a: "Thirteen: Red, White & Blue (Mega only, unnumbered), Bronze /299, Teal /250, Aqua /199, Blue /150, Purple /125, Green /99, Pink /75, Gold /50, Orange /25, Black /10, Red /5 and Platinum 1/1.",
      },
      {
        q: "What are the hardest cards to pull?",
        a: "The Tom Brady Signature Tribute relic autograph, whose versions fall between 1:67,698 and 1:203,094 hobby packs. Among regular sets, the Signature Legends Relic Autographs Platinum is 1:29,013 hobby packs.",
      },
      {
        q: "Who signed the Fan Autographs?",
        a: "Erin Andrews (Florida), Luke Combs (Appalachian State), Mike Greenberg (Northwestern) and Tim McGraw (LSU). Each is numbered to 10 or less.",
      },
    ],
  },
};

export function getSetNote(slug: string | null | undefined): SetNote | undefined {
  return slug ? SET_NOTES[slug] : undefined;
}
