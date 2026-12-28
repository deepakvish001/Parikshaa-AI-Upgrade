import { Router } from "express";
import { addPayment, findBooking } from "../data/bookings.js";
import { charge } from "../lib/bank.js";

export const payments = Router();

const answers = new Map();

payments.post("/", async (req, res) => {
  const key = req.get("idempotency-key");
  const { booking, rupees } = req.body;
  if (!key) return res.status(400).json({ error: "The payment has no key" });
  if (!Number.isInteger(rupees) || rupees < 1) {
    return res.status(400).json({ error: "Pay a whole number of rupees" });
  }
  if (!(await findBooking(booking))) {
    return res.status(404).json({ error: "No such booking" });
  }

  const before = answers.get(key);
  if (before) {
    if (before.booking !== booking || before.rupees !== rupees) {
      return res.status(422).json({ error: "This key belongs to another payment" });
    }
    return res.status(201).json(before);
  }

  const { receipt, refused } = await charge(booking, rupees);
  if (refused) return res.status(502).json({ error: refused });
  const payment = await addPayment({ booking, rupees, receipt });
  answers.set(key, payment);
  res.status(201).json(payment);
});
