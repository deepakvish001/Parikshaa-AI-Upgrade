import express from "express";
import { today } from "./clock.js";
import { orders } from "./orders.js";

const app = express();

app.get("/orders", (req, res) => {
  res.json(orders);
});

app.get("/orders/today", (req, res) => {
  const list = orders.filter((o) => o.for === today());
  if (list.length === 0) return res.status(404).json({ error: "No orders today" });
  res.json(list);
});

app.get("/orders/pending", (req, res) => {
  res.json(orders.filter((o) => !o.delivered));
});

app.get("/orders/:id", (req, res) => {
  if (!/^\d+$/.test(req.params.id)) return res.status(400).json({ error: "An order id has digits only" });
  const order = orders.find((o) => o.id === Number(req.params.id));
  if (order === undefined) return res.status(404).json({ error: "No such order" });
  res.json(order);
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
