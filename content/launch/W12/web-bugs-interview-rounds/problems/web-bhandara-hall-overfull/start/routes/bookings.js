import { Router } from "express";
import { cancel } from "../hall.js";
import { bookingShown } from "../shown.js";

export const bookings = Router();

bookings.post("/:token/cancel", async (req, res) => {
  const booking = await cancel(Number(req.params.token));
  if (!booking) return res.status(404).json({ error: "No such token" });
  res.json(bookingShown(booking));
});
