import { readFileSync } from "node:fs";

// What books and holds both need. This file imports neither of them.
const start = JSON.parse(readFileSync("stall.json", "utf8"));

export const shelf = start.books;

// The book with this id (a number), or undefined.
export function findBook(id) {
  return shelf.find((book) => book.id === id);
}

export const kept = start.holds.map((hold) => ({ ...hold, title: findBook(hold.bookId).title }));

// The name of the person this book is kept for, or null.
export function holderOf(bookId) {
  return kept.find((hold) => hold.bookId === bookId)?.name ?? null;
}
