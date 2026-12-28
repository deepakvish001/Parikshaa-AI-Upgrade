import { db } from "./db.js";

const gadgets = ["Redmi Note 13", "Prestige mixer", "Vivo Y28", "Table fan", "Samsung M15", "Hand blender", "Nokia 105"];
const number = (letters, n) => letters + "-" + String(n).padStart(4, "0");
const at = (hours) => new Date(Date.UTC(2025, 0, 6, 5) + hours * 3600000);

/** 1200 jobs that are done, and after them 15 that are open. Always the same. */
export const jobs = [
  ...Array.from({ length: 1200 }, (_, i) => ({ _id: number("K", i + 1), serial: number("SN", i + 1), gadget: gadgets[i % 7], takenOn: at(i * 7), open: false })),
  ...Array.from({ length: 15 }, (_, i) => ({ _id: number("K", 1201 + i), serial: number("SN", 1201 + i), gadget: gadgets[(i * 3) % 7], takenOn: at(9000 + ((i * 4) % 15) * 5), open: true })),
];

/** Puts them into an empty collection. */
export async function fill() {
  if ((await db.collection("jobs").countDocuments()) === 0) await db.collection("jobs").insertMany(jobs);
}
