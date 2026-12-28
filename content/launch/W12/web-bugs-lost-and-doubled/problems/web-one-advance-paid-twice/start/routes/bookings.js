import { Router } from "express";
import { findBooking, paymentsOf } from "../data/bookings.js";

export const bookings = Router();

bookings.get("/:no", async (req, res) => {
  const booking = await findBooking(Number(req.params.no));
  if (!booking) return res.status(404).json({ error: "No such booking" });
  const payments = await paymentsOf(booking.no);
  const paid = payments.reduce((sum, { rupees }) => sum + rupees, 0);
  res.json({ ...booking, paid, balance: booking.total - paid, payments });
});
