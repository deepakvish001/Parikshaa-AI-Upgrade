import express from "express";
import { MongoClient } from "mongodb";
import { podium } from "./reports.js";

const client = new MongoClient(process.env.MONGO_URL);
const db = client.db();
const app = express();

// GET /podium?month=2026-12
app.get("/podium", async (req, res) => {
  res.json(await podium(db, req.query.month));
});

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ error: err.message });
});

app.listen(process.env.PORT);
