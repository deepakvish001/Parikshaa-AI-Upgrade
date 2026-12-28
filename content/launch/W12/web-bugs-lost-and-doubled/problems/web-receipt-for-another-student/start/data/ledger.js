import { readFile } from "node:fs/promises";
import { setTimeout as pause } from "node:timers/promises";

// The ledger lies on the old computer in the office: every question takes it 30 ms.
const { students, receipts } = JSON.parse(await readFile("data/ledger.json", "utf8"));
const answer = () => pause(30);

export async function allStudents() {
  await answer();
  return students;
}

export async function findStudent(roll) {
  await answer();
  return students.find((student) => student.roll === roll);
}

// Takes the amount off what the student owes and gives what is left, or null if it is too much.
export async function lowerDue(roll, amount) {
  await answer();
  const student = students.find((one) => one.roll === roll);
  if (amount > student.due) return null;
  student.due -= amount;
  return student.due;
}

// Writes the receipt down under the next number and gives that number. Names stay in the list of students.
export async function addReceipt({ roll, amount, balance }) {
  await answer();
  const no = receipts.at(-1).no + 1;
  receipts.push({ no, roll, amount, balance });
  return no;
}

export async function findReceipt(no) {
  await answer();
  return receipts.find((receipt) => receipt.no === no);
}
