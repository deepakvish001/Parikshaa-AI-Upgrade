import assert from "node:assert/strict";
import { test } from "node:test";
import { giveBack, putUp, whereIs } from "./shelf.js";

test("the first parcel gets place 1", () => {
  assert.equal(putUp("NSK-3001"), 1);
});

test("the next parcel gets place 2", () => {
  assert.equal(putUp("NSK-3002"), 2);
});

test("a parcel that was given back is not on the shelf", () => {
  giveBack("NSK-3001");
  assert.equal(whereIs("NSK-3001"), null);
});
