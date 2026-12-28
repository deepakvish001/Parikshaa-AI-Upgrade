import express from "express";
import { plans } from "./plans.js";

const app = express();

app.get("/plans", (req, res) => {
  const { veg } = req.query;
  let found = plans;
  if (veg) found = found.filter((plan) => plan.veg === Boolean(veg));
  res.json(found);
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
