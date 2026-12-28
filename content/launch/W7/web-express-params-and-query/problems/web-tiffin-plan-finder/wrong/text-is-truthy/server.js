import express from "express";
import { plans } from "./plans.js";

const app = express();

const isTrueOrFalse = (value) => [undefined, "true", "false"].includes(value);
const isPrice = (value) => value === undefined || /^\d+$/.test(value);
const isName = (value) => value === undefined || (typeof value === "string" && value !== "");

app.get("/plans", (req, res) => {
  const { veg, jain, maxPrice, area } = req.query;
  if (!isTrueOrFalse(veg) || !isTrueOrFalse(jain) || !isPrice(maxPrice) || !isName(area)) {
    return res.status(400).json({ error: "Check the filters" });
  }

  let found = plans;
  if (veg) found = found.filter((plan) => plan.veg);
  if (jain) found = found.filter((plan) => plan.jain);
  if (maxPrice) found = found.filter((plan) => plan.price <= Number(maxPrice));
  if (area) found = found.filter((plan) => plan.areas.includes(area));
  res.json(found);
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
