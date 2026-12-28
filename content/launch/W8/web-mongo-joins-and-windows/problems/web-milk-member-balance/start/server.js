import express from "express";
import { MongoClient } from "mongodb";
import { balances } from "./reports.js";

const client = new MongoClient(process.env.MONGO_URL);
const db = client.db();
const app = express();

app.get("/balances", async (req, res) => {
  res.json(await balances(db));
});

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ error: err.message });
});

app.listen(process.env.PORT);
