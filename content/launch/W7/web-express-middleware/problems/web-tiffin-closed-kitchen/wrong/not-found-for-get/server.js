import express from "express";
import { addOrder, kitchen, orders } from "./kitchen.js";

const app = express();
app.use(express.json());

app.post("/kitchen/close", (req, res) => {
  kitchen.open = false;
  res.json(kitchen);
});

app.post("/kitchen/open", (req, res) => {
  kitchen.open = true;
  res.json(kitchen);
});

app.use("/orders", (req, res, next) => {
  if (req.method === "POST" && !kitchen.open) return res.status(503).json({ error: "The kitchen is closed" });
  next();
});

app.get("/orders", (req, res) => {
  res.json(orders);
});

app.post("/orders", (req, res) => {
  const { name, rotis } = req.body ?? {};
  if (!name || !Number.isInteger(rotis)) return res.status(400).json({ error: "An order needs a name and rotis" });
  res.status(201).json(addOrder(name, rotis));
});

app.post("/orders/:id/extra-roti", (req, res) => {
  const order = orders.find((o) => String(o.id) === req.params.id);
  if (!order) return res.status(404).json({ error: "No such order" });
  order.rotis += 1;
  res.json(order);
});

app.get("/{*address}", (req, res) => {
  res.status(404).json({ error: `Nothing at ${req.method} ${req.originalUrl}` });
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
