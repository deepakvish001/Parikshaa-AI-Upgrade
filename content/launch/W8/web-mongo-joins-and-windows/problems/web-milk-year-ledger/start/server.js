import express from "express";
import { MongoClient } from "mongodb";
import { closeYear } from "./reports.js";

const client = new MongoClient(process.env.MONGO_URL);
const db = client.db();
const app = express();
app.use(express.json());

// The scale at a centre: { "litres": 6.5, "at": "2026-05-04T06:10:00+05:30" }
app.post("/pours", async (req, res) => {
  await db.collection("pours").insertOne({ litres: req.body.litres, at: new Date(req.body.at) });
  res.sendStatus(204);
});

// Close the year that begins in April of :year, then show it.
app.post("/ledger/:year", async (req, res) => {
  await closeYear(db, Number(req.params.year));
  res.json(await pages(Number(req.params.year)));
});

app.get("/ledger/:year", async (req, res) => {
  res.json(await pages(Number(req.params.year)));
});

// The accountant signs one month: { "name": "Lata Chougule" }
app.put("/ledger/:month/signature", async (req, res) => {
  await db.collection("ledger").updateOne({ _id: req.params.month }, { $set: { signedBy: req.body.name } });
  res.sendStatus(204);
});

// The pages of one year as they stand in the ledger, April first.
const pages = (year) =>
  db.collection("ledger").find({ _id: { $gte: `${year}-04`, $lte: `${year + 1}-03` } }).sort({ _id: 1 }).toArray();

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ error: err.message });
});

app.listen(process.env.PORT);
