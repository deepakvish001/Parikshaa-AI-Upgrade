import assert from "node:assert/strict";
import { test } from "node:test";
import { parcelCharge } from "./charge.js";

test("a parcel of 300 g costs 40 rupees", () => {
  const grams = 300;

  const charge = parcelCharge(grams);

  assert.equal(charge, 40);
});

test("a parcel of 1200 g costs 75 rupees", () => {
  const grams = 1200;

  const charge = parcelCharge(grams);

  assert.equal(charge, 75);
});

test("a parcel of 4500 g costs more than 75 rupees", () => {
  const grams = 4500;

  const charge = parcelCharge(grams);

  assert.ok(charge > 75);
});
