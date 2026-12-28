import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { clearShelf, freePlaces, giveBack, PLACES, putUp, whereIs } from "./shelf.js";

const fillShelf = () => {
  for (let n = 1; n <= PLACES; n += 1) putUp(`NSK-300${n}`);
};

beforeEach(clearShelf);

test("a parcel gets the lowest free place", () => {
  assert.equal(putUp("NSK-3001"), 1);
  assert.equal(putUp("NSK-3002"), 2);
  assert.equal(whereIs("NSK-3002"), 2);
});

test("a place given back is used again before a higher one", () => {
  putUp("NSK-3001");
  putUp("NSK-3002");
  assert.equal(giveBack("NSK-3001"), 1);
  assert.equal(whereIs("NSK-3001"), null);
  assert.equal(putUp("NSK-3003"), 1);
});

test("a slip put up twice keeps its one place", () => {
  putUp("NSK-3001");
  assert.equal(putUp("NSK-3001"), 1);
  assert.equal(freePlaces(), PLACES - 1);
});

test("a slip that is not on the shelf cannot be given back", () => {
  putUp("NSK-3001");
  assert.equal(giveBack("NSK-3009"), null);
  assert.equal(freePlaces(), PLACES - 1);
});

test("a full shelf takes no more", () => {
  fillShelf();
  assert.equal(putUp("NSK-3009"), null);
  assert.equal(whereIs("NSK-3009"), null);
  assert.equal(freePlaces(), 0);
});

test("clearing a full shelf frees every place", () => {
  fillShelf();
  clearShelf();
  assert.equal(freePlaces(), PLACES);
});
