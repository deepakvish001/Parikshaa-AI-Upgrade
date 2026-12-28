import assert from "node:assert/strict";
import { test } from "node:test";
import { clearShelf, freePlaces, giveBack, PLACES, putUp, whereIs } from "./shelf.js";

test("a new parcel gets the lowest free place", () => {
  assert.equal(putUp("NSK-3001"), 3);
  assert.equal(putUp("NSK-3002"), 4);
});

test("a slip put up twice keeps its one place", () => {
  assert.equal(putUp("NSK-3001"), 3);
});

test("a full shelf takes no more", () => {
  assert.equal(putUp("NSK-3009"), null);
});

test("a place given back is used again before a higher one", () => {
  assert.equal(giveBack("NSK-2207"), 1);
  assert.equal(whereIs("NSK-2207"), null);
  assert.equal(putUp("NSK-3003"), 1);
});

test("a slip that is not on the shelf cannot be given back", () => {
  assert.equal(giveBack("NSK-3009"), null);
});

test("clearing a full shelf frees every place", () => {
  clearShelf();
  assert.equal(freePlaces(), PLACES);
});
