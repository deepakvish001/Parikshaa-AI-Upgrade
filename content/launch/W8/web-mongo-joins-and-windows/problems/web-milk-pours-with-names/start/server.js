import express from "express";
import { MongoClient } from "mongodb";
import { poursOf } from "./reports.js";

const client = new MongoClient(process.env.MONGO_URL);
const pours = client.db().collection("pours");
const app = express();

// GET /pours?day=2026-12-01
app.get("/pours", async (req, res) => {
  const pipeline = poursOf(req.query.day);
  res.json(await pours.aggregate(pipeline).toArray());
});

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ error: err.message });
});

app.listen(process.env.PORT);
