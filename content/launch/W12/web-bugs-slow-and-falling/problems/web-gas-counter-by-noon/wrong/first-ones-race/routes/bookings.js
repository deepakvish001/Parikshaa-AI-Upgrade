import { Router } from "express";
import { getDb } from "../db.js";

export const bookings = Router();

const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

// Everyone who waits for a cylinder, the longest wait first.
bookings.get("/", async (req, res) => {
  const db = await getDb();
  const waiting = await db.collection("consumers").find({ booked: { $ne: null } }).sort({ booked: 1, _id: 1 }).toArray();
  res.json(waiting.map(({ _id: no, name, street, booked }) => ({ no, name, street, booked })));
});

bookings.post("/", async (req, res) => {
  const no = String(req.body?.no ?? "");
  const booked = today();
  const db = await getDb();
  const consumers = db.collection("consumers");

  const { matchedCount } = await consumers.updateOne({ _id: no, booked: null }, { $set: { booked } });
  if (matchedCount === 0) {
    const known = await consumers.countDocuments({ _id: no });
    if (!known) return res.status(404).json({ error: "No such consumer" });
    return res.status(409).json({ error: "Already booked" });
  }

  res.status(201).json({ no, booked });
});

bookings.post("/:no/delivered", async (req, res) => {
  const { no } = req.params;
  const last = today();
  const db = await getDb();

  const { matchedCount } = await db.collection("consumers").updateOne({ _id: no, booked: { $ne: null } }, { $set: { booked: null, last } });
  if (matchedCount === 0) return res.status(409).json({ error: "Nothing is booked" });

  res.json({ no, last });
});
