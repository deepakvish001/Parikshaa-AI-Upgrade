import express from "express";
import { customers } from "./customers.js";

const app = express();

app.get("/customers", (req, res) => {
  res.json(customers);
});

app.get("/customers/:id", (req, res) => {
  const customer = customers[req.params.id - 1];
  if (!customer) return res.status(404).json({ error: "No such customer" });
  res.json(customer);
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
