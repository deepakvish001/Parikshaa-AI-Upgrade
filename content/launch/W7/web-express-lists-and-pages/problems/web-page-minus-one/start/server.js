import express from "express";
import { countBooks, sliceBooks } from "./books.js";

const app = express();

// TODO: refuse what is not a good number, and say which one it was.
app.get("/books", (req, res) => {
  const page = Number(req.query.page ?? 1);
  const limit = Number(req.query.limit ?? 10);

  res.json({
    items: sliceBooks((page - 1) * limit, limit),
    page,
    limit,
    total: countBooks(),
  });
});

app.listen(process.env.PORT);
