import assert from "node:assert/strict";
import { test } from "node:test";
import { clearShelf, freePlaces, giveBack, PLACES, putUp, whereIs } from "./shelf.js";

clearShelf();

test("the first parcels get places 1 and 2", () => {
  assert.equal(putUp("NSK-3001"), 1);
  assert.equal(putUp("NSK-3002"), 2);
});

test("a slip put up twice keeps its one place", () => {
  assert.equal(putUp("NSK-3001"), 1);
  assert.equal(freePlaces(), PLACES - 2);
});

test("a place given back is used again before a higher one", () => {
  assert.equal(giveBack("NSK-3001"), 1);
  assert.equal(whereIs("NSK-3001"), null);
  assert.equal(putUp("NSK-3003"), 1);
});

test("a full shelf takes no more", () => {
  putUp("NSK-3004");
  putUp("NSK-3005");
  assert.equal(putUp("NSK-3009"), null);
});

test("a slip that is not on the shelf cannot be given back", () => {
  assert.equal(giveBack("NSK-3009"), null);
});

test("clearing a full shelf frees every place", () => {
  clearShelf();
  assert.equal(freePlaces(), PLACES);
});
