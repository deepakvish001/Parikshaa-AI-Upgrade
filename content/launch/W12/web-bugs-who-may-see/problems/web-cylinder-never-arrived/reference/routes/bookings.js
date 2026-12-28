import { Router } from "express";
import { staffOnly } from "../people.js";
import { addBooking, allBookings, findBooking, note, shown, vans } from "../records.js";

export const bookings = Router();

bookings.get("/", (req, res) => {
  const { number, role } = req.person;
  const list = role === "staff" ? allBookings() : allBookings().filter((b) => b.customer === number);
  res.json(list.map(shown));
});

bookings.post("/", (req, res) => {
  const open = allBookings().some((b) => b.customer === req.person.number && b.status === "booked");
  if (open) return res.status(409).json({ error: "You have a cylinder on the way already" });
  res.status(201).json(shown(addBooking(req.person)));
});

bookings.param("id", (req, res, next, id) => {
  req.booking = findBooking(id);
  if (!req.booking) return res.status(404).json({ error: "No such booking" });
  next();
});

bookings.get("/:id/history", staffOnly, (req, res) => {
  res.json(req.booking.history);
});

bookings.patch("/:id", (req, res) => {
  const { booking, person } = req;
  const status = req.body?.status;
  if (status !== "delivered" && status !== "cancelled") {
    return res.status(400).json({ error: "A booking is delivered or cancelled" });
  }
  if (person.role !== "staff") {
    if (status !== "cancelled") return res.status(403).json({ error: "Office only" });
    if (booking.customer !== person.number) return res.status(404).json({ error: "No such booking" });
  }
  if (booking.status !== "booked") return res.status(409).json({ error: `Already ${booking.status}` });
  booking.status = status;
  note(booking, person, status);
  res.json(shown(booking));
});

bookings.put("/:id/van", staffOnly, (req, res) => {
  const { booking, person } = req;
  const van = req.body?.van;
  if (!vans.includes(van)) return res.status(400).json({ error: "No such van" });
  if (booking.status !== "booked") return res.status(409).json({ error: `Already ${booking.status}` });
  booking.van = van;
  note(booking, person, `on ${van}`);
  res.json(shown(booking));
});
