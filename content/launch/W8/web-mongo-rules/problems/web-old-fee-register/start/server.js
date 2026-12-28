import express from "express";
import { MongoClient } from "mongodb";
import { brokenReceipts, prepare } from "./register.js";

const db = new MongoClient(process.env.MONGO_URL).db();
const receipts = db.collection("receipts");
await prepare(db);

const app = express();
app.use(express.json());

app.post("/receipts", async (req, res) => {
  await receipts.insertOne(req.body);
  res.status(201).json({ saved: true });
});

app.get("/receipts/broken", async (req, res) => {
  const broken = await brokenReceipts(db);
  res.json(broken.map((r) => r.receiptNo));
});

app.patch("/receipts/:receiptNo", async (req, res) => {
  const change = {};
  if ("amount" in req.body) change.amount = req.body.amount;
  if ("cls" in req.body) change.cls = req.body.cls;
  const { matchedCount } = await receipts.updateOne({ receiptNo: req.params.receiptNo }, { $set: change });
  if (matchedCount === 0) return res.status(404).json({ error: "There is no such receipt" });
  res.json({ saved: true });
});

app.use((err, req, res, next) => {
  console.error(err.message);
  if (err.code === 11000) return res.status(409).json({ error: "This receipt number is taken" });
  if (err.code === 121) return res.status(422).json({ error: "The receipt breaks a rule" });
  res.status(500).json({ error: "Something went wrong" });
});

app.listen(process.env.PORT, () => console.log("The fee window is open"));
