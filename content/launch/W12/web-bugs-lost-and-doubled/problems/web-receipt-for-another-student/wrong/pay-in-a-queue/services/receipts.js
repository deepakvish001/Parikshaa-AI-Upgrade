import { addReceipt, findReceipt, findStudent, lowerDue } from "../data/ledger.js";
import { Refused } from "../lib/refused.js";

const receipt = { no: 0, roll: 0, name: "", amount: 0, balance: 0 };

let turn = Promise.resolve();

// One payment after the other.
export function payFee(roll, amount) {
  const mine = turn.then(() => pay(roll, amount));
  turn = mine.catch(() => {});
  return mine;
}

async function pay(roll, amount) {
  const student = await findStudent(roll);
  if (!student) throw new Refused(404, "No student with this roll number");
  receipt.roll = student.roll;
  receipt.name = student.name;
  receipt.amount = amount;
  const balance = await lowerDue(roll, amount);
  if (balance === null) throw new Refused(409, "This is more than the student owes");
  receipt.balance = balance;
  receipt.no = await addReceipt(receipt);
  return { ...receipt };
}

export async function copyOf(no) {
  const saved = await findReceipt(no);
  if (!saved) throw new Refused(404, "No receipt with this number");
  Object.assign(receipt, saved);
  const student = await findStudent(saved.roll);
  receipt.name = student.name;
  return receipt;
}
