import assert from "node:assert/strict";
import { test } from "node:test";
import { book, charge, chargedKilos, labelsFor, zoneOf } from "./booking.js";

const parcel = { from: "641001", to: "641601", grams: 3400 };

test("a part of a kilo is charged as a whole one", () => {
  assert.equal(chargedKilos(1), 1);
  assert.equal(chargedKilos(2000), 2);
  assert.equal(chargedKilos(2001), 3);
});

test("near means that the first two digits are the same", () => {
  assert.equal(zoneOf("641001", "641601"), "near");
  assert.equal(zoneOf("641001", "682001"), "far");
});

test("each zone has its price for the first kilo and for the next ones", () => {
  assert.equal(charge(1, "near"), 40);
  assert.equal(charge(3, "near"), 70);
  assert.equal(charge(1, "far"), 70);
  assert.equal(charge(3, "far"), 130);
});

test("a parcel gets every label that fits, in any order", () => {
  assert.deepEqual(labelsFor(20, false), []);
  assert.deepEqual(labelsFor(21, true).toSorted(), ["FRAGILE", "TWO PEOPLE"]);
});

test("a booking charges the kilos that it shows", () => {
  const { zone, kilos, rupees, labels } = book(parcel);
  assert.deepEqual({ zone, kilos, rupees, labels }, { zone: "near", kilos: 4, rupees: 85, labels: [] });
});

test("a booking puts the labels on a heavy, fragile parcel", () => {
  const { labels } = book({ ...parcel, grams: 20_500, fragile: true });
  assert.deepEqual(labels.toSorted(), ["FRAGILE", "TWO PEOPLE"]);
});

for (const grams of [0, -500, 1.5, "900"]) {
  test(`a weight of ${JSON.stringify(grams)} is refused`, () => {
    assert.throws(() => book({ ...parcel, grams }), { code: "BAD_WEIGHT" });
  });
}
