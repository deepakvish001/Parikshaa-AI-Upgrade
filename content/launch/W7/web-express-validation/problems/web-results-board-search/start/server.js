import express from "express";
import { z } from "zod";
import { results } from "./results.js";

const app = express();

app.get("/results", (req, res) => {
  const { minAge, maxPoints, from, to } = req.query;
  let found = results;
  if (minAge) found = found.filter((r) => r.age >= Number(minAge));
  if (maxPoints) found = found.filter((r) => r.points <= Number(maxPoints));
  if (from) found = found.filter((r) => r.date >= from);
  if (to) found = found.filter((r) => r.date <= to);
  res.json(found);
});

app.listen(process.env.PORT, () => console.log("The board is up"));
