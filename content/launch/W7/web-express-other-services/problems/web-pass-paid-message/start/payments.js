import express from "express";
import { now } from "./clock.js";
import { addDays } from "./passes.js";

export const payments = express.Router();

payments.post("/payments/events", (req, res) => {
  // Is it from the payment company? Then do it, once.
  res.status(501).json({ error: "Not written yet" });
});
