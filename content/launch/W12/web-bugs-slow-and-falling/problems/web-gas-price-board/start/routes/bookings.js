import { Router } from "express";
import { readFile } from "node:fs/promises";

const SIZES = ["5 kg", "14.2 kg", "19 kg"];
const list = JSON.parse(await readFile("data/bookings.json", "utf8"));

export const bookings = Router();

bookings.get("/", (req, res) => res.json(list));

bookings.post("/", (req, res) => {
  const { consumer, size } = req.body ?? {};
  if (!/^\d{5}$/.test(consumer)) return res.status(400).json({ error: "A consumer number has 5 digits" });
  if (!SIZES.includes(size)) return res.status(400).json({ error: `Sizes are ${SIZES.join(", ")}` });
  if (list.some((one) => one.consumer === String(consumer) && one.size === size)) return res.status(409).json({ error: "This refill is booked already" });
  const booking = { no: list.length + 1, consumer: String(consumer), size };
  list.push(booking);
  res.status(201).json(booking);
});
