import { Router } from "express";
import { receiptText } from "./receipt.js";
import { allBills, findBill } from "./store.js";

export const bills = Router();

bills.get("/", (req, res) => {
  const { number, role } = req.person;
  const mine = allBills().filter((bill) => role === "staff" || bill.consumer === number);
  res.json(mine.map(({ id, name, month, amount, paid }) => ({ id, name, month, amount, paid })));
});

bills.get("/:id", (req, res) => {
  const bill = findBill(req.params.id);
  if (!bill || (req.person.role !== "staff" && bill.name !== req.person.name)) return res.status(404).json({ error: "No such bill" });
  res.json(bill);
});

bills.get("/:id/receipt", (req, res) => {
  const bill = findBill(req.params.id);
  if (!bill || (req.person.role !== "staff" && bill.name !== req.person.name)) return res.status(404).json({ error: "No such bill" });
  if (!bill.paid) return res.status(409).json({ error: "This bill is not paid yet" });
  res.type("text").send(receiptText(bill));
});
