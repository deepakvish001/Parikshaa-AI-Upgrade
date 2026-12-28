import { Router } from "express";
import { allBookings } from "../data/bookings.js";
import { isDay } from "../lib/days.js";
import { takings } from "../lib/takings.js";

export const report = Router();

report.get("/", async (req, res) => {
  const { from, to } = req.query;
  if (!isDay(from) || !isDay(to)) {
    return res.status(400).json({ error: "Give both days, as 2026-11-01" });
  }
  if (from > to) {
    return res.status(400).json({ error: "The first day is after the last" });
  }
  res.json(takings(await allBookings(), from, to));
});
