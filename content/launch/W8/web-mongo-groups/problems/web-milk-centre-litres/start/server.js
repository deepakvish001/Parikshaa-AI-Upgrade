import express from "express";
import { MongoClient } from "mongodb";
import { centreTotals } from "./reports.js";

const client = new MongoClient(process.env.MONGO_URL);
const pours = client.db().collection("pours");
const app = express();

// GET /reports/centres?day=2026-12-01
app.get("/reports/centres", async (req, res) => {
  const pipeline = centreTotals(req.query.day);
  res.json(await pours.aggregate(pipeline).toArray());
});

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ error: err.message });
});

app.listen(process.env.PORT);
