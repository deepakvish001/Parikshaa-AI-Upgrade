import express from "express";
import { findPage } from "./books.js";

const app = express();

const PUBLIC_FIELDS = ["id", "title", "author", "price"];

// The same query, with another page.
function addressOf(query, page) {
  const known = {};
  for (const name of Object.keys({ ...query, page })) {
    if (["q", "page", "limit", "fields"].includes(name)) known[name] = query[name];
  }
  return `/books?${new URLSearchParams({ ...known, page })}`;
}

app.get("/books", (req, res) => {
  const fields = req.query.fields === undefined ? PUBLIC_FIELDS : req.query.fields.split(",");
  if (!fields.every((field) => PUBLIC_FIELDS.includes(field))) {
    return res.status(400).json({ error: "No such field", allowed: PUBLIC_FIELDS });
  }

  const result = findPage(req.query);

  const links = {};
  if (result.page > 1) links.prev = addressOf(req.query, result.page - 1);
  if (result.page < result.pages) links.next = addressOf(req.query, result.page + 1);
  if (links.prev || links.next) res.links(links);

  const items = result.items.map((book) =>
    Object.fromEntries(fields.map((field) => [field, book[field]])),
  );
  res.json({ ...result, items });
});

app.listen(process.env.PORT);
