// The stall's store. It trusts its caller: it cuts with whatever numbers it is given.
const books = [
  { id: 1, title: "The Well at Ratnapur", price: 40 },
  { id: 2, title: "Trigonometry Step by Step", price: 95 },
  { id: 3, title: "Stories for a Power Cut", price: 30 },
  { id: 4, title: "Clerk Exam Papers", price: 120 },
  { id: 5, title: "Growing Chillies on a Roof", price: 55 },
  { id: 6, title: "The Last Tonga", price: 45 },
  { id: 7, title: "Everyday Marathi", price: 60 },
  { id: 8, title: "Bicycle Repair at Home", price: 70 },
  { id: 9, title: "Biology Diagrams", price: 85 },
  { id: 10, title: "A Cook in the Navy", price: 50 },
  { id: 11, title: "Rivers of the Deccan", price: 65 },
  { id: 12, title: "Typing in Thirty Days", price: 35 },
];

export function countBooks() {
  return books.length;
}

// `count` books, after skipping the first `from`.
export function sliceBooks(from, count) {
  return books.slice(from, from + count);
}
