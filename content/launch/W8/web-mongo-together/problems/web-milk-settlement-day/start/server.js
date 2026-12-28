import express from "express";
import { db } from "./db.js";
import { settle } from "./settlements.js";

const app = express();

// All the books at a glance.
app.get("/books", async (req, res) => {
  const cash = await db.collection("cash").findOne({ _id: "main" });
  const payments = await db.collection("payments").find().sort({ _id: 1 }).toArray();
  const pours = await db.collection("pours").find().sort({ _id: 1 }).toArray();
  res.json({ cash: cash.paise, payments, pours });
});

app.post("/settlements/:member", async (req, res) => {
  const { result, payment } = await settle(Number(req.params.member));
  if (result !== "ok") return res.status(409).json({ error: result });
  res.status(201).json(payment);
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.message });
});

app.listen(process.env.PORT);
