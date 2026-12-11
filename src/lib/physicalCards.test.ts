import { test } from "node:test";
import assert from "node:assert/strict";
import { countPhysicalCards, physicalCardKey, type PhysicalCardRow } from "./physicalCards";

// Helper: build a row quickly.
const row = (o: Partial<PhysicalCardRow> & { appearanceId: number }): PhysicalCardRow => ({
  insertSetId: 1,
  cardNumber: null,
  ...o,
});

test("numbered singles: n distinct card_numbers → n cards", () => {
  const rows = [
    row({ appearanceId: 1, cardNumber: "1", playerId: 10 }),
    row({ appearanceId: 2, cardNumber: "2", playerId: 11 }),
    row({ appearanceId: 3, cardNumber: "3", playerId: 12 }),
  ];
  assert.equal(countPhysicalCards(rows), 3);
});

test("numbered dual: 2 rows share card_number → 1 card", () => {
  const rows = [
    row({ appearanceId: 1, cardNumber: "DA-1", playerId: 10, coPlayerIds: [11] }),
    row({ appearanceId: 2, cardNumber: "DA-1", playerId: 11, coPlayerIds: [10] }),
  ];
  assert.equal(countPhysicalCards(rows), 1);
});

test("numbered triple: 3 rows share card_number → 1 card", () => {
  const rows = [
    row({ appearanceId: 1, cardNumber: "TA-1", playerId: 10, coPlayerIds: [11, 12] }),
    row({ appearanceId: 2, cardNumber: "TA-1", playerId: 11, coPlayerIds: [10, 12] }),
    row({ appearanceId: 3, cardNumber: "TA-1", playerId: 12, coPlayerIds: [10, 11] }),
  ];
  assert.equal(countPhysicalCards(rows), 1);
});

test("numberless singles: n rows, no co-players → n cards", () => {
  const rows = Array.from({ length: 33 }, (_, i) =>
    row({ appearanceId: i + 1, cardNumber: "", playerId: 100 + i })
  );
  assert.equal(countPhysicalCards(rows), 33);
});

test("numberless dual linked by co-players: 2 rows → 1 card", () => {
  const rows = [
    row({ appearanceId: 1, cardNumber: "", playerId: 10, coPlayerIds: [11] }),
    row({ appearanceId: 2, cardNumber: "", playerId: 11, coPlayerIds: [10] }),
  ];
  assert.equal(countPhysicalCards(rows), 1);
});

test("same subject five times numberless in one subset → 5 cards", () => {
  // e.g. the T205 Cy Young insert: 5 numberless single-subject rows, one player.
  const rows = Array.from({ length: 5 }, (_, i) =>
    row({ appearanceId: i + 1, cardNumber: "", playerId: 999 })
  );
  assert.equal(countPhysicalCards(rows), 5);
});

test("mixed numbered and numberless in one subset", () => {
  const rows = [
    row({ appearanceId: 1, cardNumber: "1", playerId: 10 }),
    row({ appearanceId: 2, cardNumber: "2", playerId: 11 }),
    row({ appearanceId: 3, cardNumber: "", playerId: 12 }),
    row({ appearanceId: 4, cardNumber: "", playerId: 13 }),
  ];
  // 2 numbered + 2 numberless singles = 4
  assert.equal(countPhysicalCards(rows), 4);
});

test("cards in different insert sets never collapse, even with same card_number", () => {
  const rows = [
    row({ insertSetId: 1, appearanceId: 1, cardNumber: "1", playerId: 10 }),
    row({ insertSetId: 2, appearanceId: 2, cardNumber: "1", playerId: 10 }),
  ];
  assert.equal(countPhysicalCards(rows), 2);
});

test("physicalCardKey: numbered keys on (insertSet, cardNumber); numberless single on appearance", () => {
  assert.equal(physicalCardKey(row({ appearanceId: 7, cardNumber: "RG-2", playerId: 10 })), "1#RG-2");
  assert.equal(physicalCardKey(row({ appearanceId: 7, cardNumber: "", playerId: 10 })), "1#∅#a7");
  // whitespace-only card number is treated as empty
  assert.equal(physicalCardKey(row({ appearanceId: 7, cardNumber: "  ", playerId: 10 })), "1#∅#a7");
});
