import express from "express";
import { deliveries } from "./deliveries.js";

const app = express();

app.get("/deliveries", (req, res) => {
  const areas = [req.query.area].flat().filter(Boolean);
  if (areas.length === 0) return res.json(deliveries);
  res.json(deliveries.filter((d) => areas.includes(d.area)));
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
