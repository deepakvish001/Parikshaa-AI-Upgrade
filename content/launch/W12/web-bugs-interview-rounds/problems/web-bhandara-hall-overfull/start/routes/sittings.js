import { Router } from "express";
import { bookings, sittings as all } from "../db.js";
import { book } from "../hall.js";
import { bookingShown, kitchenList, sittingShown } from "../shown.js";

export const sittings = Router();

sittings.param("id", async (req, res, next, id) => {
  req.sitting = await all.findOne({ _id: id });
  if (!req.sitting) return res.status(404).json({ error: "No such sitting" });
  next();
});

sittings.get("/", async (req, res) => {
  const list = await all.find().sort({ day: 1, at: 1 }).toArray();
  res.json(list.map(sittingShown));
});

sittings.get("/:id", (req, res) => {
  res.json(sittingShown(req.sitting));
});

sittings.get("/:id/kitchen", async (req, res) => {
  const booked = await bookings.find({ sitting: req.sitting._id, status: "booked" }).sort({ _id: 1 }).toArray();
  res.json(kitchenList(booked));
});

function problemIn({ name, phone, seats }) {
  if (typeof name !== "string" || name.trim() === "") return "For whom?";
  if (typeof phone !== "string" || !/^\d{10}$/.test(phone)) return "The phone number has ten digits";
  if (!Number.isInteger(seats) || seats < 1 || seats > 10) return "One phone books 1 to 10 seats";
  return null;
}

sittings.post("/:id/bookings", async (req, res) => {
  const { name, phone, seats } = req.body ?? {};
  const problem = problemIn({ name, phone, seats });
  if (problem) return res.status(400).json({ error: problem });

  const { refused, booking } = await book(req.sitting, { name: name.trim(), phone, seats });
  if (refused) return res.status(409).json({ error: refused });
  res.status(201).json(bookingShown(booking));
});
