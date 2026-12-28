import express from "express";
import { today } from "./clock.js";
import { orders } from "./orders.js";

const app = express();

app.get("/orders", (req, res) => {
  res.json(orders);
});

app.get("/orders/:id", (req, res) => {
  if (!/^\d+$/.test(req.params.id)) return res.status(400).json({ error: "An order id has digits only" });
  const order = orders.find((o) => o.id === Number(req.params.id));
  if (order === undefined) return res.status(404).json({ error: "No such order" });
  res.json(order);
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
