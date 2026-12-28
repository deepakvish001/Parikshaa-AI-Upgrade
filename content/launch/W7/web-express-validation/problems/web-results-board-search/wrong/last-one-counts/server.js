import express from "express";
import { z } from "zod";
import { results } from "./results.js";

const app = express();

const wholeNumber = z.string().regex(/^[0-9]+$/).transform(Number);

const Search = z.object({
  minAge: wholeNumber.optional(),
  maxPoints: wholeNumber.optional(),
  from: z.iso.date().optional(),
  to: z.iso.date().optional(),
});

app.get("/results", (req, res) => {
  const query = {};
  for (const [name, value] of Object.entries(req.query)) query[name] = [value].flat().at(-1);
  const asked = Search.safeParse(query);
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
