// The books of the whole market, in no order at all. Each `addedAt` is written
// in the same form and in the same zone, so the later text is the later time.
let books = [
  { id: 5, title: "Tally for Beginners", price: 110, addedAt: "2026-10-18T07:45:00+05:30" },
  { id: 2, title: "Poems from Pune", price: 40, addedAt: "2026-10-17T08:30:00+05:30" },
  { id: 3, title: "A Map of Old Nashik", price: 130, addedAt: "2026-10-18T09:20:00+05:30" },
  { id: 6, title: "Class Ten Science", price: 70, addedAt: "2026-10-17T08:30:00+05:30" },
  { id: 4, title: "The Fitter's Handbook", price: 90, addedAt: "2026-10-16T18:10:00+05:30" },
  { id: 7, title: "Kite Season", price: 25, addedAt: "2026-10-18T07:45:00+05:30" },
  { id: 1, title: "The Blue Umbrella Seller", price: 35, addedAt: "2026-10-17T19:05:00+05:30" },
];

let lastId = Math.max(0, ...books.map((book) => book.id));

// A new list each time; you may sort it.
export function allBooks() {
  return [...books];
}

export function addBook({ title, price, addedAt }) {
  lastId += 1;
  const book = { id: lastId, title, price, addedAt };
  books.push(book);
  return book;
}

export function sellBook(id) {
  books = books.filter((book) => book.id !== id);
}
