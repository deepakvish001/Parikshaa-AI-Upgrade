import { Router } from "express";
import { db } from "../data/db.js";

export const bookings = Router();

bookings.delete("/:ticket", async (req, res) => {
  const booking = await db.collection("bookings").findOneAndDelete({ ticket: req.params.ticket });
  if (!booking) return res.status(404).json({ error: "No such ticket" });
  await db.collection("trips").updateOne({ _id: booking.trip }, { $inc: { left: booking.seats } });
  res.status(204).end();
});
