import express from "express";
import { MongoClient } from "mongodb";
import { centres, trips } from "./reports.js";

const client = new MongoClient(process.env.MONGO_URL);
const collection = client.db().collection("trips");
const app = express();

app.get("/reports/trips", async (req, res) => {
  res.json(await collection.aggregate(trips()).toArray());
});

app.get("/reports/centres", async (req, res) => {
  res.json(await collection.aggregate(centres()).toArray());
});

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ error: err.message });
});

app.listen(process.env.PORT);
