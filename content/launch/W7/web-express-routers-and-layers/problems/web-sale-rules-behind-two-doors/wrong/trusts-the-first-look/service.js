import { allBooks, findBook, putBack, saveSale, take } from "./store.js";

// A sale that breaks a rule. Only the code is fixed: each door says it in its own way.
class SaleError extends Error {
  constructor(code) {
    super(`No sale: ${code}`);
    this.code = code;
  }
}

export function books() {
  return allBooks();
}

// Sells books: `lines` is a list of {bookId, copies}. Gives the sale, or throws an error with a `code`.
export async function sell(lines) {
  if (!Array.isArray(lines) || lines.length === 0) throw new SaleError("empty-sale");
  if (!lines.every((line) => Number.isInteger(line.copies) && line.copies > 0)) throw new SaleError("bad-copies");

  let price = 0;
  let copies = 0;
  let short = false;
  for (const line of lines) {
    const book = await findBook(line.bookId);
    if (book === null) throw new SaleError("no-such-book");
    if (book.copies < line.copies) short = true;
    price += book.price * line.copies;
    copies += line.copies;
  }
  if (short) throw new SaleError("not-enough");
  const total = copies >= 5 ? Math.floor((price * 9) / 10) : price;

  // From here on the shelf changes. Whatever goes wrong, all that was taken goes back.
  const taken = [];
  try {
    for (const line of lines) {
      await take(line.bookId, line.copies);
      taken.push(line);
    }
    return await saveSale({ lines, total });
  } catch (error) {
    for (const line of taken) await putBack(line.bookId, line.copies);
    throw error;
  }
}
