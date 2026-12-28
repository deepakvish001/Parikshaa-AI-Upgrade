import express from "express";
import { db } from "./db.js";
import { Refused } from "./refused.js";
import { transfer } from "./transfers.js";

const app = express();
app.use(express.json());

app.get("/accounts", async (req, res) => {
  res.json(await db.collection("accounts").find().sort({ _id: 1 }).toArray());
});

app.get("/entries", async (req, res) => {
  res.json(await db.collection("entries").find({}, { projection: { _id: 0 } }).toArray());
});

app.post("/transfers", async (req, res) => {
  const { from, to, paise } = req.body ?? {};
  const whole = [from, to, paise].every(Number.isInteger);
  if (!whole || paise <= 0 || from === to) return res.status(400).json({ error: "not a transfer" });

  res.status(201).json(await transfer(from, to, paise));
});

app.use((err, req, res, next) => {
  if (err instanceof Refused) return res.status(err.status).json({ error: err.message });
  console.error(err);
  res.status(500).json({ error: err.message });
});

app.listen(process.env.PORT);
