import assert from "node:assert/strict";
import { test } from "node:test";
import { chargedKilos } from "./booking.js";

test("a part of a kilo is charged as a whole one", () => {
  assert.equal(chargedKilos(2100), 3);
});
