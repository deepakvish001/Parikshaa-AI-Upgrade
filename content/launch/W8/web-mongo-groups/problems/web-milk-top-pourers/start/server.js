import express from "express";
import { MongoClient } from "mongodb";
import { topPourers } from "./reports.js";

const client = new MongoClient(process.env.MONGO_URL);
const pours = client.db().collection("pours");
const app = express();

// GET /reports/best?from=2026-12-01&to=2026-12-31&atLeast=20&top=3
app.get("/reports/best", async (req, res) => {
  const { from, to, atLeast, top } = req.query;
  const pipeline = topPourers({ from, to, atLeast: Number(atLeast), top: Number(top) });
  res.json(await pours.aggregate(pipeline).toArray());
});

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ error: err.message });
});

app.listen(process.env.PORT);
