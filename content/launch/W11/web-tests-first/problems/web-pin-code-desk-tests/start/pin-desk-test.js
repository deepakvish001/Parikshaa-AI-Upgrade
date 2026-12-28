import assert from "node:assert/strict";
import { test } from "node:test";
import { cleanPin, findBranch } from "./pin-desk.js";

test("spaces in a pin code are taken out", () => {
  const pin = cleanPin("462 001");

  assert.equal(pin, "462001");
});
