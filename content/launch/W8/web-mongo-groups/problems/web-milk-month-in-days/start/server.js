import express from "express";
import { MongoClient } from "mongodb";
import { byDay, byMonth } from "./reports.js";

const client = new MongoClient(process.env.MONGO_URL);
const pours = client.db().collection("pours");
const app = express();

// GET /reports/days?month=2026-12
app.get("/reports/days", async (req, res) => {
  res.json(await pours.aggregate(byDay(req.query.month)).toArray());
});

// GET /reports/months?year=2026
app.get("/reports/months", async (req, res) => {
  res.json(await pours.aggregate(byMonth(req.query.year)).toArray());
});

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ error: err.message });
});

app.listen(process.env.PORT);
