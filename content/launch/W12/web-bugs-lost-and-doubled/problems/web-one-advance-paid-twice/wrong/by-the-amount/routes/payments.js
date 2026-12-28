import { Router } from "express";
import { addPayment, findBooking, giveKeyBack, keepAnswer, takeKey, waitForAnswer } from "../data/bookings.js";
import { charge } from "../lib/bank.js";

export const payments = Router();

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

  const seen = await takeKey(key, { booking, rupees });
  if (seen && (seen.booking !== booking || seen.rupees !== rupees)) {
    return res.status(422).json({ error: "This key belongs to another payment" });
  }
  const same = `${booking}: ${rupees}`;
  if (await takeKey(same, { booking, rupees })) {
    const payment = await waitForAnswer(same);
    if (!payment) return res.status(502).json({ error: "The payment did not go through. Try again." });
    return res.status(201).json(payment);
  }

  const { receipt, refused } = await charge(booking, rupees);
  if (refused) {
    await giveKeyBack(same);
    return res.status(502).json({ error: refused });
  }
  const payment = await addPayment({ booking, rupees, receipt });
  await keepAnswer(same, payment);
  res.status(201).json(payment);
});
