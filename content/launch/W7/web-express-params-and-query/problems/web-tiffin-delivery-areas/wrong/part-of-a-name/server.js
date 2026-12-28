import express from "express";
import { deliveries } from "./deliveries.js";

const app = express();

app.get("/deliveries", (req, res) => {
  const { area } = req.query;
  if (!area) return res.json(deliveries);
  res.json(deliveries.filter((d) => area.includes(d.area)));
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
