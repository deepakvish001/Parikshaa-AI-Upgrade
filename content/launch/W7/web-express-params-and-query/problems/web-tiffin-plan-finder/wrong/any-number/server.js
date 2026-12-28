import express from "express";
import { plans } from "./plans.js";

const app = express();

const isTrueOrFalse = (value) => [undefined, "true", "false"].includes(value);
const isPrice = (value) => value === undefined || !Number.isNaN(Number(value));
const isName = (value) => value === undefined || (typeof value === "string" && value !== "");

app.get("/plans", (req, res) => {
  const { veg, jain, maxPrice, area } = req.query;
  if (!isTrueOrFalse(veg) || !isTrueOrFalse(jain) || !isPrice(maxPrice) || !isName(area)) {
    return res.status(400).json({ error: "Check the filters" });
  }

  const found = plans.filter(
    (plan) =>
      (veg === undefined || plan.veg === (veg === "true")) &&
      (jain === undefined || plan.jain === (jain === "true")) &&
      (maxPrice === undefined || plan.price <= Number(maxPrice)) &&
      (area === undefined || plan.areas.includes(area)),
  );
  res.json(found);
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
