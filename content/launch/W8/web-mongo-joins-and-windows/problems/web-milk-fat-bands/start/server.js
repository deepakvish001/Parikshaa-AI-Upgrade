import express from "express";
import { MongoClient } from "mongodb";
import { fatBands } from "./reports.js";

const client = new MongoClient(process.env.MONGO_URL);
const pours = client.db().collection("pours");
const app = express();

// GET /reports/fat?day=2026-12-01
app.get("/reports/fat", async (req, res) => {
  res.json(await fatBands(pours, req.query.day));
});

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ error: err.message });
});

app.listen(process.env.PORT);
