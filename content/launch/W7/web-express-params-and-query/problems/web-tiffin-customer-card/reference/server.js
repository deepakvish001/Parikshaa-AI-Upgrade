import express from "express";
import { customers } from "./customers.js";

const app = express();

app.get("/customers", (req, res) => {
  res.json(customers);
});

app.get("/customers/:id", (req, res) => {
  const customer = customers.find((c) => String(c.id) === req.params.id);
  if (customer === undefined) return res.status(404).json({ error: "No such customer" });
  res.json(customer);
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
