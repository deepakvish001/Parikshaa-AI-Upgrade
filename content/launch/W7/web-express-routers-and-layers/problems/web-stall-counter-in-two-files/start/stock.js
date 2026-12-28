import { readFileSync } from "node:fs";

const books = JSON.parse(readFileSync("books.json", "utf8"));

// Every book on the stall.
export function all() {
  return books;
}

// The book with this id (a number), or undefined.
export function find(id) {
  return books.find((book) => book.id === id);
}

// Puts a book on the stall and gives it back with its new id.
export function add({ title, price }) {
  const book = { id: Math.max(0, ...books.map((b) => b.id)) + 1, title, price };
  books.push(book);
  return book;
}
