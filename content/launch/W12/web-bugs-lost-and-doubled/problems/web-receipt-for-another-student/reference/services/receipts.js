import { addReceipt, findReceipt, findStudent, lowerDue } from "../data/ledger.js";
import { Refused } from "../lib/refused.js";

export async function payFee(roll, amount) {
  const student = await findStudent(roll);
  if (!student) throw new Refused(404, "No student with this roll number");
  const balance = await lowerDue(roll, amount);
  if (balance === null) throw new Refused(409, "This is more than the student owes");
  const no = await addReceipt({ roll, amount, balance });
  return { no, roll, name: student.name, amount, balance };
}

export async function copyOf(no) {
  const saved = await findReceipt(no);
  if (!saved) throw new Refused(404, "No receipt with this number");
  const student = await findStudent(saved.roll);
  return { ...saved, name: student.name };
}
