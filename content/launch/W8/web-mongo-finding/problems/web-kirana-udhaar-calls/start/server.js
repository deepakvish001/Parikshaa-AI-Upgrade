import express from "express";
import { MongoClient } from "mongodb";
import { notOver, toCall, unchecked, unpaid } from "./slips.js";

const client = new MongoClient(process.env.MONGO_URL);
const slips = client.db().collection("slips");
const app = express();

app.get("/unpaid", async (req, res) => {
  res.json(await unpaid(slips));
});

app.get("/unchecked", async (req, res) => {
  res.json(await unchecked(slips));
});

app.get("/calls", async (req, res) => {
  const before = new Date(`${req.query.before}T00:00:00+05:30`);
  res.json(await toCall(slips, before));
});

app.get("/not-over/:rupees", async (req, res) => {
  res.json(await notOver(slips, Number(req.params.rupees) * 100));
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: "Something broke" });
});

app.listen(process.env.PORT);
