import { readFileSync } from "node:fs";

// All ids are numbers. An offer: {id, bookId, buyer, rupees}
const { books, offers } = JSON.parse(readFileSync("market.json", "utf8"));
let lastId = Math.max(0, ...offers.map((offer) => offer.id));

export function bookById(id) {
  return books.find((book) => book.id === id);
}

export function offersOf(bookId) {
  return offers.filter((offer) => offer.bookId === bookId);
}

// Offer ids run through the whole market, not from 1 for each book.
export function offerById(id) {
  return offers.find((offer) => offer.id === id);
}

export function addOffer({ bookId, buyer, rupees }) {
  lastId += 1;
  const offer = { id: lastId, bookId, buyer, rupees };
  offers.push(offer);
  return offer;
}

export function removeOffer(id) {
  const at = offers.findIndex((offer) => offer.id === id);
  if (at !== -1) offers.splice(at, 1);
}
