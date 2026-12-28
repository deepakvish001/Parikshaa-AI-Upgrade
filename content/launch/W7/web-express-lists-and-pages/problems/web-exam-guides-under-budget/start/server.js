import express from "express";
import { guides } from "./guides.js";
import { inOrder } from "./order.js";

const app = express();

// TODO: subject, minPrice, maxPrice and inStock do nothing yet.
app.get("/guides", (req, res) => {
  const { sort } = req.query;
  const page = Number(req.query.page ?? 1);
  const limit = Number(req.query.limit ?? 5);

  const items = inOrder(guides, sort);

  res.json({ items, page, limit, total: items.length, pages: 1 });
});

app.listen(process.env.PORT);
