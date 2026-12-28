import express from "express";
import { MongoClient } from "mongodb";
import { salesOfDay } from "./day-book.js";

const client = new MongoClient(process.env.MONGO_URL);
const sales = client.db().collection("sales");
const app = express();

// True for "2026-11-03", false for "2026-13-40", "2026-02-30" and "today".
function isDay(text) {
  const date = new Date(`${text}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === text;
}

app.get("/sales", async (req, res) => {
  const { day } = req.query;
  if (!isDay(day)) return res.status(400).json({ error: "day must be a date like 2026-11-03" });
  res.json(await salesOfDay(sales, day));
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: "Something broke" });
});

app.listen(process.env.PORT);
