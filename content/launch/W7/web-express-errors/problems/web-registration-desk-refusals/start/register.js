import { z } from "zod";
import { DeskError } from "./refusals.js";

// What is on the desk's disk. Not all of it is in order.
const rows = [
  { number: 701, name: "Lalrinpuia", age: 15, school: "Champhai High School" },
  { number: 702, name: "Tenzin Dolma", age: "fourteen", school: "Tawang Public School" },
  { number: 703, name: "Navpreet Kaur Dhaliwal", age: 16, school: "Moga Girls School" },
];
const guardians = {
  701: '{"name": "Zothanpuii", "relation": "mother"}',
  703: '{"name": "Harjit Singh", "relation": ',
};

const Row = z.object({ number: z.int(), name: z.string(), age: z.int(), school: z.string() });

export function find(number) {
  const row = rows.find((r) => String(r.number) === number);
  if (row === undefined) throw new DeskError(404, "no_athlete", `There is no athlete ${number}`);
  return Row.parse(row);
}

export function guardianOf(number) {
  return JSON.parse(guardians[find(number).number]);
}

export function add(form) {
  if (rows.some((r) => r.name === form.name && r.school === form.school)) {
    throw new DeskError(409, "already_registered", `${form.name} is registered already`);
  }
  const row = { number: 701 + rows.length, ...form };
  rows.push(row);
  return row;
}

// The badge printer has numbers of its own for what goes wrong.
export async function printBadge(athlete) {
  if (athlete.name.length > 16) throw Object.assign(new Error("Printer tray B: the label is too long"), { status: 3 });
  return { printed: athlete.name };
}
