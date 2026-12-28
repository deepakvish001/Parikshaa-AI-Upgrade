import { Router } from "express";
import { addAdvance, allBookings, cancel, changePlates, oneBooking } from "../lib/bookings.js";

export const bookings = Router();

const isWhole = (number, most) => Number.isInteger(number) && number >= 1 && number <= most;
const notFound = (res) => res.status(404).json({ error: "No booking with this number" });

bookings.get("/", async (req, res) => {
  res.json(await allBookings());
});

bookings.get("/:id", async (req, res) => {
  const booking = await oneBooking(Number(req.params.id));
  if (!booking) return notFound(res);
  res.json(booking);
});

bookings.patch("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { plates } = req.body ?? {};
  if (!isWhole(plates, 2000)) {
    return res.status(400).json({ error: "Plates must be a whole number from 1 to 2000" });
  }
  if (!(await changePlates(id, plates))) return notFound(res);
  res.json({ id, plates });
});

bookings.post("/:id/advance", async (req, res) => {
  const id = Number(req.params.id);
  const { rupees } = req.body ?? {};
  if (!isWhole(rupees, 500000)) {
    return res.status(400).json({ error: "An advance is from 1 to 5,00,000 rupees" });
  }
  const advance = await addAdvance(id, rupees);
  if (!advance) return notFound(res);
  res.json({ id, advance });
});

bookings.post("/:id/cancel", async (req, res) => {
  const id = Number(req.params.id);
  if (!(await cancel(id))) return notFound(res);
  res.json({ id, status: "cancelled" });
});
