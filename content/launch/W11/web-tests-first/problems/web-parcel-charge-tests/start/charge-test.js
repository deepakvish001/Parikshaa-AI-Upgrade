import assert from "node:assert/strict";
import { test } from "node:test";
import { parcelCharge } from "./charge.js";

test("a parcel of 300 g costs 40 rupees", () => {
  // Prepare: what goes in.
  const grams = 300;

  // Do: call the function once.
  const charge = parcelCharge(grams);

  // Compare: first what came out, then what the rule says.
  assert.equal(charge, 40);
});
