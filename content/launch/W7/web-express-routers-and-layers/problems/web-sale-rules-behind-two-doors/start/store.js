import { readFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";

// The shelf and the sales. Every call takes a moment, as a database does.
const shelf = JSON.parse(readFileSync("books.json", "utf8"));
const sales = [];

// Every book: {id, title, price, copies}
export async function allBooks() {
  await wait(10);
  return shelf.map((book) => ({ ...book }));
}

// The book with this id (a number), or null.
export async function findBook(id) {
  await wait(10);
  const book = shelf.find((one) => one.id === id);
  return book ? { ...book } : null;
}

// Takes copies from the shelf and gives true. If there are too few it takes none and gives false.
export async function take(id, copies) {
  await wait(10);
  breaksAt(`take ${id}`);
  const book = shelf.find((one) => one.id === id);
  if (book.copies < copies) return false;
  book.copies -= copies;
  return true;
}

// Puts copies back on the shelf.
export async function putBack(id, copies) {
  await wait(10);
  shelf.find((one) => one.id === id).copies += copies;
}

// Writes the sale down and gives it back with its id: {id, lines, total}
export async function saveSale({ lines, total }) {
  await wait(10);
  breaksAt("saveSale");
  const sale = { id: sales.length + 1, lines, total };
  sales.push(sale);
  return sale;
}

// Some days the disk fails. STORE_BREAKS says at which call; that call then changes nothing.
function breaksAt(call) {
  if (process.env.STORE_BREAKS !== call) return;
  throw Object.assign(new Error("cannot write /home/farida/register.db"), { code: "EIO" });
}
