import express from "express";
import { customers, nextId, today } from "./customers.js";

const app = express();
app.use(express.json());

app.get("/customers", (req, res) => {
  res.json(customers);
});

app.get("/customers/:id", (req, res) => {
  const customer = customers.find((c) => String(c.id) === req.params.id);
  if (customer === undefined) return res.status(404).json({ error: "No such customer" });
  res.json(customer);
});

app.post("/customers", (req, res) => {
  const { name, area, rotis } = req.body;
  const customer = { id: nextId(), name, area, rotis: rotis || 4, balance: 0, vip: false, since: today() };
  customers.push(customer);
  res.status(201).location(`/customers/${customer.id}`).json(customer);
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
