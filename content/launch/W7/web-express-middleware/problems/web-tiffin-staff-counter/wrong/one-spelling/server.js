import express from "express";
import { kitchen, orders } from "./data.js";

const app = express();

function staffOnly(req, res, next) {
  if (req.get("X-Staff-Key") !== process.env.STAFF_KEY) return res.status(401).json({ error: "Staff only" });
  next();
}

app.use((req, res, next) => {
  if (req.path === "/kitchen" || req.path.startsWith("/kitchen/")) return staffOnly(req, res, next);
  next();
});

app.get("/kitchen-tour", (req, res) => {
  res.json({ day: "Sunday", from: "11:00", price: 0 });
});

app.get("/kitchen", (req, res) => {
  res.json(kitchen);
});

app.get("/kitchen/stock", (req, res) => {
  res.json(kitchen.stock);
});

app.get("/kitchen/shifts", (req, res) => {
  res.json(kitchen.shifts);
});

app.get("/orders/:id", (req, res) => {
  const order = orders.get(req.params.id);
  if (!order) return res.status(404).json({ error: "No such order" });
  res.json(order);
});

app.delete("/orders/:id", staffOnly, (req, res) => {
  if (!orders.delete(req.params.id)) return res.status(404).json({ error: "No such order" });
  res.sendStatus(204);
});

app.use((req, res) => {
  res.status(404).json({ error: "Nothing here" });
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
