import { Router } from "express";

// The routes work with any store that has all, find, add and remove. They do not ask which one it is.
export function bookRoutes(store) {
  const books = Router();

  books.get("/", async (req, res) => {
    res.json(await store.all());
  });

  books.get("/cheapest", async (req, res) => {
    const list = await store.all();
    list.sort((a, b) => a.price - b.price);
    res.json(list.slice(0, 1));
  });

  books.get("/:id", async (req, res) => {
    const book = await store.find(Number(req.params.id));
    if (book === null) return res.status(404).json({ error: "No such book" });
    if (req.query.for === "student") book.price -= 20;
    res.json(book);
  });

  books.post("/", async (req, res) => {
    res.status(201).json(await store.add(req.body));
  });

  books.delete("/:id", async (req, res) => {
    const gone = await store.remove(Number(req.params.id));
    if (gone === false) return res.status(404).json({ error: "No such book" });
    res.status(204).end();
  });

  return books;
}
