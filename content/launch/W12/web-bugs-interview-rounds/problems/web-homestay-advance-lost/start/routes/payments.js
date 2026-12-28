import { Router } from "express";
import { payments as all } from "../db.js";
import { cancelPayment } from "../money.js";

export const payments = Router();

payments.post("/:id/cancel", async (req, res) => {
  const id = Number(req.params.id);
  if (await cancelPayment(id)) return res.json({ id, cancelled: true });
  if (await all.findOne({ _id: id })) return res.status(409).json({ error: "Cancelled already" });
  res.status(404).json({ error: "No such payment" });
});
