import { Router } from "express";
import { allStudents } from "../data/ledger.js";
import { Refused } from "../lib/refused.js";
import { copyOf, payFee } from "../services/receipts.js";

export const fees = Router();

fees.get("/students", async (req, res) => {
  res.json(await allStudents());
});

fees.post("/fees", async (req, res) => {
  const { roll, amount } = req.body ?? {};
  if (!Number.isInteger(amount) || amount < 1) {
    throw new Refused(400, "The amount must be whole rupees, 1 or more");
  }
  res.status(201).json(await payFee(roll, amount));
});

fees.get("/fees/:no", async (req, res) => {
  res.json(await copyOf(Number(req.params.no)));
});
