import { Router } from "express";
import { allBookings } from "../data/bookings.js";

export const bookings = Router();

bookings.get("/", async (req, res) => {
  res.json(await allBookings());
});
