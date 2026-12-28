import { Router } from "express";
import { addExtra, allBookings, findBooking, menuById, menuNames } from "../data/store.js";
import { billOf } from "../lib/bill.js";
import { isRupees, toPaise } from "../lib/money.js";

export const bookings = Router();

bookings.get("/", async (req, res) => {
  const word = String(req.query.dish ?? "").trim().toLowerCase();
  const names = await menuNames();
  const list = (await allBookings()).filter(({ dishes }) =>
    dishes.some(({ dish, name }) => (names.get(dish) ?? name).toLowerCase().includes(word)));
  res.json(list.map(({ no, family, date }) => ({ no, family, date })));
});

bookings.param("no", async (req, res, next, no) => {
  req.booking = await findBooking(Number(no));
  if (!req.booking) return res.status(404).json({ error: "No such booking" });
  next();
});

bookings.get("/:no/bill", async (req, res) => {
  res.json(billOf(req.booking, await menuById()));
});

bookings.get("/:no/kitchen", async (req, res) => {
  const names = await menuNames();
  res.json(req.booking.dishes.map(({ dish, name, plates }) => ({ name: names.get(dish) ?? name, plates })));
});

bookings.post("/:no/extras", async (req, res) => {
  const { name, rupees } = req.body;
  if (!name?.trim() || !isRupees(rupees)) {
    return res.status(400).json({ error: "An extra needs a name and an amount such as 750.50" });
  }
  const booking = await addExtra(req.booking.no, { name: name.trim(), paise: toPaise(rupees) });
  res.status(201).json(billOf(booking, await menuById()));
});
