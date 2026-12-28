import express from "express";
import { plans } from "./plans.js";

const app = express();

app.get("/plans", (req, res) => {
  const { veg, jain, maxPrice, area } = req.query;
  const refuse = () => res.status(400).json({ error: "Check the filters" });
  let found = plans;

  if (area !== undefined) {
    if (typeof area !== "string" || area === "") return refuse();
    found = found.filter((plan) => plan.areas.includes(area));
    if (found.length === 0) return res.json([]);
  }
  if (veg !== undefined) {
    if (veg !== "true" && veg !== "false") return refuse();
    found = found.filter((plan) => String(plan.veg) === veg);
    if (found.length === 0) return res.json([]);
  }
  if (jain !== undefined) {
    if (jain !== "true" && jain !== "false") return refuse();
    found = found.filter((plan) => String(plan.jain) === jain);
    if (found.length === 0) return res.json([]);
  }
  if (maxPrice !== undefined) {
    if (!/^\d+$/.test(maxPrice)) return refuse();
    found = found.filter((plan) => plan.price <= Number(maxPrice));
  }
  res.json(found);
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
