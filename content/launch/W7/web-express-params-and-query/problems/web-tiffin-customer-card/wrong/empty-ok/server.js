import express from "express";
import { customers } from "./customers.js";

const app = express();

app.get("/customers", (req, res) => {
  res.json(customers);
});

app.get("/customers/:id", (req, res) => {
  const customer = customers.find((c) => c.id === Number(req.params.id));
  if (!customer) return res.json({ error: "No such customer" });
  res.json(customer);
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
