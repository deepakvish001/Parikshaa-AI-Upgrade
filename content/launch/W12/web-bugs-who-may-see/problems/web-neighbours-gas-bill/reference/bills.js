import { Router } from "express";
import { receiptText } from "./receipt.js";
import { allBills, findBill } from "./store.js";

export const bills = Router();

const maySee = (person, bill) => person.role === "staff" || bill.consumer === person.number;

/** The bill of this number, if this person may see it. */
function billFor(person, id) {
  const bill = findBill(id);
  return bill && maySee(person, bill) ? bill : undefined;
}

bills.get("/", (req, res) => {
  const mine = allBills().filter((bill) => maySee(req.person, bill));
  res.json(mine.map(({ id, name, month, amount, paid }) => ({ id, name, month, amount, paid })));
});

bills.get("/:id", (req, res) => {
  const bill = billFor(req.person, req.params.id);
  if (!bill) return res.status(404).json({ error: "No such bill" });
  res.json(bill);
});

bills.get("/:id/receipt", (req, res) => {
  const bill = billFor(req.person, req.params.id);
  if (!bill) return res.status(404).json({ error: "No such bill" });
  if (!bill.paid) return res.status(409).json({ error: "This bill is not paid yet" });
  res.type("text").send(receiptText(bill));
});
