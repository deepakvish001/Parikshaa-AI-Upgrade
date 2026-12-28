import express from "express";
import { deliveries } from "./deliveries.js";

const app = express();

app.get("/deliveries", (req, res) => {
  const { area } = req.query;
  if (area === undefined) return res.json(deliveries);
  const areas = Array.isArray(area) ? area : [area];
  res.json(deliveries.filter((d) => areas.includes(d.area)));
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
