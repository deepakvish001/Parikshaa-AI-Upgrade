import { Router } from "express";
import { billFor, dueOf } from "../bill.js";
import { bookings as all } from "../db.js";
import { paymentsOf, takePayment } from "../money.js";

export const bookings = Router();

bookings.param("id", async (req, res, next, id) => {
  req.booking = await all.findOne({ _id: Number(id) });
  if (!req.booking) return res.status(404).json({ error: "No such booking" });
  next();
});

bookings.get("/", async (req, res) => {
  const list = await all.find().sort({ from: 1, _id: 1 }).toArray();
  res.json(list.map((booking) => {
    const { _id: id, guest, room, from, to } = booking;
    return { id, guest, room, from, to, due: dueOf(booking) };
  }));
});

bookings.get("/:id/bill", async (req, res) => {
  res.json(billFor(req.booking, await paymentsOf(req.booking._id)));
});

bookings.post("/:id/payments", async (req, res) => {
  const { kind, amount } = req.body ?? {};
  if (kind !== "advance" && kind !== "final") return res.status(400).json({ error: "An advance, or the final payment?" });
  if (!Number.isInteger(amount) || amount < 1) return res.status(400).json({ error: "How many rupees?" });

  const { _id: id, on } = await takePayment(req.booking._id, kind, amount);
  res.status(201).json({ id, kind, amount, on });
});
