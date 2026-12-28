import express from "express";

const app = express();
app.use(express.urlencoded());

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
  const { name, rotis, spicy, extras = [] } = req.body;
  if (!Number(rotis) || !/^\d+$/.test(rotis)) return res.status(400).json({ error: "Write the rotis as a number" });
  const order = { id: orders.length + 1, name, rotis: Number(rotis), spicy: spicy === "on", extras: [extras].flat() };
  orders.push(order);
  res.redirect(303, `/orders/${order.id}`);
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
