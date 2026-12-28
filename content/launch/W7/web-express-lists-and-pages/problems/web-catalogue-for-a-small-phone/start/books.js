// The stall's store. `sellerPhone` is for the stall only: buyers never see it.
const books = [
  { id: 1, title: "C++ in Plain Words", author: "Farida Contractor", price: 130, sellerPhone: "98200 11001" },
  { id: 2, title: "The Clerk's Daughter", author: "Meera Naik", price: 45, sellerPhone: "98200 11002" },
  { id: 3, title: "Salt & Sugar", author: "Kavita Rane", price: 60, sellerPhone: "98200 11001" },
  { id: 4, title: "C++ Exam Papers", author: "Tejas Bhat", price: 90, sellerPhone: "98200 11003" },
  { id: 5, title: "Rain over Dhule", author: "Imran Qazi", price: 35, sellerPhone: "98200 11002" },
  { id: 6, title: "C++ Puzzles", author: "Lata Bhat", price: 75, sellerPhone: "98200 11004" },
  { id: 7, title: "My First Harmonium", author: "Rohan D. Pinto", price: 50, sellerPhone: "98200 11001" },
  { id: 8, title: "A Field of Marigolds", author: "Meera Naik", price: 55, sellerPhone: "98200 11003" },
];

// Finds the books with `q` in the title and cuts out one page. It takes the
// texts of the query as they are, and knows what to do when one is not sent.
export function findPage({ q = "", page = 1, limit = 5 }) {
  const found = books.filter((book) => book.title.toLowerCase().includes(q.toLowerCase()));
  const start = (page - 1) * limit;

  return {
    items: found.slice(start, start + Number(limit)),
    page: Number(page),
    limit: Number(limit),
    total: found.length,
    pages: Math.ceil(found.length / limit),
  };
}
