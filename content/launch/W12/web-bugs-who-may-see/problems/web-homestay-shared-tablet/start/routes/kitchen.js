import { Router } from "express";
import { addOrder, menu } from "../guests.js";
import { guestOnly } from "../sessions.js";

export const kitchen = Router();

kitchen.get("/menu", (req, res) => {
  res.json(menu);
});

kitchen.get("/orders", guestOnly, (req, res) => {
  res.json(req.guest.orders);
});

kitchen.post("/orders", guestOnly, (req, res) => {
  const { dish, plates } = req.body ?? {};
  if (!Number.isInteger(plates) || plates < 1 || plates > 20) {
    return res.status(400).json({ error: "From 1 to 20 plates, please" });
  }
  const order = addOrder(req.guest, dish, plates);
  if (!order) return res.status(400).json({ error: "We do not cook that" });
  res.status(201).json(order);
});
