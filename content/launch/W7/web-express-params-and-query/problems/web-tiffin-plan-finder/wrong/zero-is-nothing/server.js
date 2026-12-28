import express from "express";
import { plans } from "./plans.js";

const app = express();

const isTrueOrFalse = (value) => [undefined, "true", "false"].includes(value);
const isPrice = (value) => value === undefined || /^\d+$/.test(value);
const isName = (value) => value === undefined || (typeof value === "string" && value !== "");

app.get("/plans", (req, res) => {
  const { veg, jain, area } = req.query;
  if (!isTrueOrFalse(veg) || !isTrueOrFalse(jain) || !isPrice(req.query.maxPrice) || !isName(area)) {
    return res.status(400).json({ error: "Check the filters" });
  }

  const maxPrice = Number(req.query.maxPrice);
  let found = plans;
  if (veg) found = found.filter((plan) => String(plan.veg) === veg);
  if (jain) found = found.filter((plan) => String(plan.jain) === jain);
  if (maxPrice) found = found.filter((plan) => plan.price <= maxPrice);
  if (area) found = found.filter((plan) => plan.areas.includes(area));
  res.json(found);
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
