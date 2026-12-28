import { Router } from "express";
import { db } from "../data/db.js";
import { ledger } from "../data/ledger.js";

export const bookings = Router();

bookings.get("/:no", async (req, res) => {
  const no = Number(req.params.no);
  const booking = await db.collection("bookings").findOne({ no }, { projection: { _id: 0 } });
  if (!booking) return res.status(404).json({ error: "No such booking" });
  const payments = await db.collection("payments")
    .find({ booking: no }, { projection: { _id: 0, booking: 0 } })
    .sort({ on: 1 })
    .toArray();
  res.json({ ...booking, payments });
});

bookings.post("/:no/payments", async (req, res) => {
  const no = Number(req.params.no);
  const { rupees, on } = req.body;
  if (!Number.isInteger(rupees) || rupees < 1 || !on) {
    return res.status(400).json({ error: "A payment needs a date and whole rupees" });
  }
  if (!(await db.collection("bookings").findOne({ no }))) {
    return res.status(404).json({ error: "No such booking" });
  }
  await db.collection("payments").insertOne({ booking: no, rupees, on });
  const [line] = await ledger({ no });
  res.status(201).json(line);
});
