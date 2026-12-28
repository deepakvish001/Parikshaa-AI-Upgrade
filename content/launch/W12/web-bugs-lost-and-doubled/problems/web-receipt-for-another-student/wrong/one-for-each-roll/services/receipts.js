import { addReceipt, findReceipt, findStudent, lowerDue } from "../data/ledger.js";
import { Refused } from "../lib/refused.js";

const receipts = new Map();

function receiptOf(roll) {
  if (!receipts.has(roll)) receipts.set(roll, { no: 0, roll, name: "", amount: 0, balance: 0 });
  return receipts.get(roll);
}

export async function payFee(roll, amount) {
  const student = await findStudent(roll);
  if (!student) throw new Refused(404, "No student with this roll number");
  const receipt = receiptOf(roll);
  receipt.name = student.name;
  receipt.amount = amount;
  const balance = await lowerDue(roll, amount);
  if (balance === null) throw new Refused(409, "This is more than the student owes");
  receipt.balance = balance;
  receipt.no = await addReceipt(receipt);
  return receipt;
}

export async function copyOf(no) {
  const saved = await findReceipt(no);
  if (!saved) throw new Refused(404, "No receipt with this number");
  const receipt = Object.assign(receiptOf(saved.roll), saved);
  const student = await findStudent(saved.roll);
  receipt.name = student.name;
  return receipt;
}
