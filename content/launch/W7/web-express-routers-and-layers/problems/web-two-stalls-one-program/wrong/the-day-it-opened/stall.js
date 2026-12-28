import express from "express";

// Makes one stall. All it needs is handed in; all it remembers lives inside this call.
export function makeStall({ name, books, today, tell }) {
  const shelf = books.map((book) => ({ ...book }));
  const sales = [];
  const day = today();
  let lastId = Math.max(0, ...shelf.map((book) => book.id));

  const stall = express();
  stall.use(express.json());

  stall.get("/", (req, res) => {
    res.json({ stall: name, sold: sales.length });
  });

  stall.get("/books", (req, res) => {
    res.json(shelf.filter((book) => !book.soldOn));
  });

  stall.post("/books", (req, res) => {
    lastId += 1;
    const book = { id: lastId, title: req.body.title, price: req.body.price };
    shelf.push(book);
    res.status(201).json(book);
  });

  stall.post("/books/:id/sold", (req, res) => {
    const book = shelf.find((one) => one.id === Number(req.params.id) && !one.soldOn);
    if (!book) return res.status(404).json({ error: "No such book" });
    book.soldOn = day;
    sales.push(book);
    tell(`${name}: ${book.title}`);
    res.json(book);
  });

  stall.get("/sales", (req, res) => {
    res.json(sales);
  });

  return stall;
}
