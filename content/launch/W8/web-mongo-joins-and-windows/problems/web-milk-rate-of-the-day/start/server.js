import express from "express";
import { MongoClient } from "mongodb";
import { billLines } from "./reports.js";

const client = new MongoClient(process.env.MONGO_URL);
const pours = client.db().collection("pours");
const app = express();

// GET /members/14/bill?from=2026-12-01&to=2026-12-15
app.get("/members/:number/bill", async (req, res) => {
  const { from, to } = req.query;
  const pipeline = billLines(Number(req.params.number), from, to);
  res.json(await pours.aggregate(pipeline).toArray());
});

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ error: err.message });
});

app.listen(process.env.PORT);
