import express from "express";
import { MongoClient } from "mongodb";
import { daySummary } from "./reports.js";

const client = new MongoClient(process.env.MONGO_URL);
const pours = client.db().collection("pours");
const app = express();

// GET /reports/day?day=2026-12-01
app.get("/reports/day", async (req, res) => {
  res.json(await daySummary(pours, req.query.day));
});

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ error: err.message });
});

app.listen(process.env.PORT);
