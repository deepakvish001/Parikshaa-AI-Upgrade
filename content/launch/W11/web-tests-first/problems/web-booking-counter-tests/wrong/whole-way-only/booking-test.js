import assert from "node:assert/strict";
import { test } from "node:test";
import { book } from "./booking.js";

const parcel = { from: "641001", to: "641601", grams: 3400 };

test("a booking charges the kilos that it shows", () => {
  const { zone, kilos, rupees, labels } = book(parcel);
  assert.deepEqual({ zone, kilos, rupees, labels }, { zone: "near", kilos: 4, rupees: 85, labels: [] });
});

test("a booking to another region costs more", () => {
  const { zone, rupees } = book({ ...parcel, to: "110001" });
  assert.equal(zone, "far");
  assert.equal(rupees, 160);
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
