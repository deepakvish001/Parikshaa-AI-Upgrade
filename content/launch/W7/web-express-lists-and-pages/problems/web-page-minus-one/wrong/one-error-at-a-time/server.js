import express from "express";
import { countBooks, sliceBooks } from "./books.js";

const app = express();

const TOP_LIMIT = 50;

// Gives { value } or { problem }, never a guess.
function wholeNumber(sent, { fallback, top = Infinity }) {
  if (sent === undefined) return { value: fallback };
  if (typeof sent !== "string") return { problem: "Send it only once" };
  if (!/^[0-9]+$/.test(sent)) return { problem: "Use the digits 0 to 9 only" };

  const value = Number(sent);
  if (value < 1) return { problem: "The smallest is 1" };
  if (value > top) return { problem: `The largest is ${top}` };
  return { value };
}

app.get("/books", (req, res) => {
  const page = wholeNumber(req.query.page, { fallback: 1 });
  if (page.problem) return res.status(400).json({ errors: { page: page.problem } });

  const limit = wholeNumber(req.query.limit, { fallback: 10, top: TOP_LIMIT });
  if (limit.problem) return res.status(400).json({ errors: { limit: limit.problem } });

  res.json({
    items: sliceBooks((page.value - 1) * limit.value, limit.value),
    page: page.value,
    limit: limit.value,
    total: countBooks(),
  });
});

app.listen(process.env.PORT);
