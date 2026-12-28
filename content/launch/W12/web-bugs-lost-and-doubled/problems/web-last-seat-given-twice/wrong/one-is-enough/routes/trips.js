import { Router } from "express";
import { db } from "../data/db.js";
import { nextTicket } from "../lib/tickets.js";

const MOST_SEATS = 6;

export const trips = Router();

const view = ({ _id, ...trip }) => ({ id: _id, ...trip });

trips.get("/", async (req, res) => {
  const list = await db.collection("trips").find().sort({ leaves: 1 }).toArray();
  res.json(list.map(view));
});

trips.get("/:id", async (req, res) => {
  const trip = await db.collection("trips").findOne({ _id: req.params.id });
  if (!trip) return res.status(404).json({ error: "No such trip" });
  const passengers = await db.collection("bookings")
    .find({ trip: trip._id }, { projection: { _id: 0, trip: 0 } })
    .sort({ _id: 1 })
    .toArray();
  res.json({ ...view(trip), passengers });
});

trips.post("/:id/bookings", async (req, res) => {
  const { name, seats } = req.body;
  if (!name?.trim() || !Number.isInteger(seats) || seats < 1 || seats > MOST_SEATS) {
    return res.status(400).json({ error: `Give a name and 1 to ${MOST_SEATS} seats` });
  }
  const trip = await db.collection("trips").findOne({ _id: req.params.id });
  if (!trip) return res.status(404).json({ error: "No such trip" });
  if (trip.left < seats) {
    return res.status(409).json({ error: "Not enough seats", left: trip.left });
  }
  const ticket = await nextTicket();
  const { modifiedCount } = await db.collection("trips").updateOne(
    { _id: trip._id, left: { $gt: 0 } },
    { $inc: { left: -seats } },
  );
  if (modifiedCount === 0) return res.status(409).json({ error: "Not enough seats", left: 0 });
  await db.collection("bookings").insertOne({ trip: trip._id, ticket, name: name.trim(), seats });
  res.status(201).json({ ticket, name: name.trim(), seats, rupees: seats * trip.fare });
});
