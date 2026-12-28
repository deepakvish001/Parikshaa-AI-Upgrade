import { allBooks, findBook, putBack, saveSale, take } from "./store.js";

export function books() {
  return allBooks();
}

// Sells books: `lines` is a list of {bookId, copies}. Gives the sale, or throws an error with a `code`.
export async function sell(lines) {
  // The rules, the total and the shelf are yours.
  return saveSale({ lines, total: 0 });
}
