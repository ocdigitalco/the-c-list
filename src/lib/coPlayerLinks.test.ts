import { test } from "node:test";
import assert from "node:assert/strict";
import { coPlayerLinkPairs, type CoPlayerAppearance } from "./coPlayerLinks";

test("two numberless rows in one subset with no co_players produce zero links", () => {
  const apps: CoPlayerAppearance[] = [
    { id: 1, insertSetId: 10, cardNumber: "", playerId: 100 },
    { id: 2, insertSetId: 10, cardNumber: "", playerId: 101 },
  ];
  assert.deepEqual(coPlayerLinkPairs(apps), []);
});

test("many numberless rows in one subset never cross-link (the set-44 artifact)", () => {
  const apps: CoPlayerAppearance[] = Array.from({ length: 33 }, (_, i) => ({
    id: i + 1, insertSetId: 10, cardNumber: "", playerId: 100 + i,
  }));
  assert.equal(coPlayerLinkPairs(apps).length, 0);
});

test("whitespace-only card number is treated as numberless → no links", () => {
  const apps: CoPlayerAppearance[] = [
    { id: 1, insertSetId: 10, cardNumber: "   ", playerId: 100 },
    { id: 2, insertSetId: 10, cardNumber: "   ", playerId: 101 },
  ];
  assert.deepEqual(coPlayerLinkPairs(apps), []);
});

test("two numbered rows sharing a card_number → bidirectional links", () => {
  const apps: CoPlayerAppearance[] = [
    { id: 1, insertSetId: 10, cardNumber: "DA-1", playerId: 100 },
    { id: 2, insertSetId: 10, cardNumber: "DA-1", playerId: 101 },
  ];
  const links = coPlayerLinkPairs(apps);
  assert.equal(links.length, 2);
  assert.deepEqual(new Set(links.map((l) => `${l.appearanceId}->${l.coPlayerId}`)), new Set(["1->101", "2->100"]));
});

test("a numbered triple yields 6 directed links; a numbered single yields none", () => {
  const triple: CoPlayerAppearance[] = [
    { id: 1, insertSetId: 10, cardNumber: "TA-1", playerId: 100 },
    { id: 2, insertSetId: 10, cardNumber: "TA-1", playerId: 101 },
    { id: 3, insertSetId: 10, cardNumber: "TA-1", playerId: 102 },
  ];
  assert.equal(coPlayerLinkPairs(triple).length, 6);
  const single: CoPlayerAppearance[] = [{ id: 9, insertSetId: 10, cardNumber: "1", playerId: 100 }];
  assert.equal(coPlayerLinkPairs(single).length, 0);
});

test("same card_number in different insert sets does not link across them", () => {
  const apps: CoPlayerAppearance[] = [
    { id: 1, insertSetId: 10, cardNumber: "1", playerId: 100 },
    { id: 2, insertSetId: 11, cardNumber: "1", playerId: 101 },
  ];
  assert.deepEqual(coPlayerLinkPairs(apps), []);
});
