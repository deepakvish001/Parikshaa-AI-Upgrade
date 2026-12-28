import assert from "node:assert/strict";
import { test } from "node:test";
import { pinsOf, readSlip } from "./slip.js";

test("a slip's line gives its id", () => {
  const slip = readSlip("BK204 | Asha Nair | 560001 | 1250");

  assert.equal(slip.id, "BK204");
});
