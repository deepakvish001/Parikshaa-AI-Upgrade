import express from "express";
import { deliveries } from "./deliveries.js";

const app = express();

app.get("/deliveries", (req, res) => {
  const areas = [req.query.area].flat().filter(Boolean);
  if (areas.length === 0) return res.json(deliveries);
  const found = deliveries.filter((d) => areas.includes(d.area));
  if (found.length === 0) return res.status(404).json({ error: "No deliveries" });
  res.json(found);
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
