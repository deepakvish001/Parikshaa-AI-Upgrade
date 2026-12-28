import assert from "node:assert/strict";
import { test } from "node:test";
import { pinsOf, readSlip } from "./slip.js";

test("a line becomes a slip with its four fields", () => {
  const slip = readSlip("BK204 | Asha Nair | 560001 | 1250");

  const text = JSON.stringify(slip);
  assert.equal(text, '{"id":"BK204","to":"Asha Nair","pin":"560001","grams":1250}');
});

test("the pins come in the order of the lines", () => {
  const lines = [
    "BK311 | Imran Shaikh | 682001 | 400",
    "BK312 | Leela Menon | 600004 | 2300",
    "BK313 | Vikas Rao | 411001 | 90",
  ];

  const pins = pinsOf(lines);

  assert.deepEqual(pins, ["682001", "600004", "411001"]);
});
