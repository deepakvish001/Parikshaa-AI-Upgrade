import { Router } from "express";
import { forget } from "./cache.js";
import { addEvent, addGift, eventsOf, menu } from "./ledger.js";
import { findByPhone } from "./people.js";

const open = Router();
const isMonth = (text) => typeof text === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(text);
const isDay = (text) => typeof text === "string" && /^\d{4}-\d{2}-\d{2}$/.test(text) && isMonth(text.slice(0, 7));
const isText = (text) => typeof text === "string" && text.trim() !== "";

open.get("/menu", async (req, res) => {
  res.json(await menu());
});

open.get("/events", async (req, res) => {
  const { month } = req.query;
  if (!isMonth(month)) return res.status(400).json({ error: "Which month? For example 2026-06" });
  res.json(await eventsOf(month));
});

const clerkOnly = (req, res, next) => {
  if (req.person === undefined) return res.status(401).json({ error: "Please sign in" });
  if (req.person.role !== "clerk") return res.status(403).json({ error: "Only for the office" });
  next();
};

open.post("/gifts", clerkOnly, async (req, res) => {
  const { phone, date, amount, purpose } = req.body ?? {};
  const donor = findByPhone(phone);
  if (donor === undefined) return res.status(404).json({ error: "No donor with this phone" });
  if (!isDay(date) || !Number.isInteger(amount) || amount < 1 || !isText(purpose)) {
    return res.status(400).json({ error: "A gift needs a date, an amount in rupees and a purpose" });
  }
  await addGift({ donor: donor.id, date, amount, purpose });
  forget();
  res.status(201).json({ name: donor.name, date, amount, purpose });
});

open.post("/events", clerkOnly, async (req, res) => {
  const { date, title } = req.body ?? {};
  if (!isDay(date) || !isText(title)) return res.status(400).json({ error: "An event needs a date and a title" });
  await addEvent({ date, title });
  forget();
  res.status(201).json({ date, title });
});

export default open;
