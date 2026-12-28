import express from "express";
import { guides } from "./guides.js";
import { inOrder } from "./order.js";

const app = express();

app.get("/guides", (req, res) => {
  const { subject, minPrice, maxPrice, inStock, sort } = req.query;
  const page = Number(req.query.page ?? 1);
  const limit = Number(req.query.limit ?? 5);

  // 1. Filter: a guide must pass every filter that was sent.
  let found = guides;
  if (subject !== undefined) found = found.filter((guide) => guide.subject === subject);
  if (minPrice !== undefined) found = found.filter((guide) => guide.price >= Number(minPrice));
  else if (maxPrice !== undefined) found = found.filter((guide) => guide.price <= Number(maxPrice));
  if (inStock !== undefined) {
    const wanted = inStock === "true";
    found = found.filter((guide) => guide.copies > 0 === wanted);
  }

  // 2. Sort all that was found.
  const sorted = inOrder(found, sort);

  // 3. Cut one page out of it.
  const start = (page - 1) * limit;
  res.json({
    items: sorted.slice(start, start + limit),
    page,
    limit,
    total: found.length,
    pages: Math.ceil(found.length / limit),
  });
});

app.listen(process.env.PORT);
