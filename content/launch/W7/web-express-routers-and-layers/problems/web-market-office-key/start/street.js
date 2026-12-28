import { Router } from "express";
import { stalls } from "./market.js";

// What anybody on the street may ask.
export const street = Router();

street.get("/stalls", (req, res) => {
  res.json(stalls.map(({ id, name }) => ({ id, name })));
});

street.get("/office-hours", (req, res) => {
  res.json({ opens: "07:00", closes: "13:00" });
});
