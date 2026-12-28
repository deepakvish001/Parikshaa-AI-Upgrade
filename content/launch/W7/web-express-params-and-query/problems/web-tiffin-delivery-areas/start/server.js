import express from "express";
import { deliveries } from "./deliveries.js";

const app = express();

app.get("/deliveries", (req, res) => {
  res.json(deliveries);
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
