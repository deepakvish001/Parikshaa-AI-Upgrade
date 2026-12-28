import express from "express";
import { z } from "zod";
import { results } from "./results.js";

const app = express();

const wholeNumber = z.string().regex(/^[0-9]+$/).transform(Number);

const Search = z.object({
  minAge: wholeNumber.optional(),
  maxPoints: wholeNumber.optional(),
  from: z.string().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/).optional(),
  to: z.string().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/).optional(),
});

app.get("/results", (req, res) => {
  const asked = Search.safeParse(req.query);
  if (!asked.success) {
    return res.status(400).json({ error: "A number is written in digits, a date as 2026-11-14, and each comes once" });
  }
  const { minAge, maxPoints, from, to } = asked.data;
  const found = results.filter(
    (r) =>
      (minAge === undefined || r.age >= minAge) &&
      (maxPoints === undefined || r.points <= maxPoints) &&
      (from === undefined || r.date >= from) &&
      (to === undefined || r.date <= to),
  );
  res.json(found);
});

app.listen(process.env.PORT, () => console.log("The board is up"));
