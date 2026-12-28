import express from "express";

const app = express();

const orders = [];

app.get("/", (req, res) => {
  res.sendFile("order.html", { root: import.meta.dirname });
});

app.get("/orders/:id", (req, res) => {
  const order = orders.find((o) => String(o.id) === req.params.id);
  if (order === undefined) return res.status(404).json({ error: "No such order" });
  res.json(order);
});

app.post("/orders", (req, res) => {
  const order = { id: orders.length + 1, ...req.body };
  orders.push(order);
  res.status(201).json(order);
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
