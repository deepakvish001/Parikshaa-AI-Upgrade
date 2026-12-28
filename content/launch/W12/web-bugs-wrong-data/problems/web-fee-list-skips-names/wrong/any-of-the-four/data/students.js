import { db } from "./db.js";

const PAGE_SIZE = 10;
const FIELDS = { _id: 0, roll: 1, name: 1, phone: 1, tuition: 1, books: 1 };

const students = db.collection("students");

const owing = { $or: [{ tuition: { $gt: 0 } }, { books: { $gt: 0 } }] };

function startingWith(text) {
  const start = new RegExp(`^${text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "i");
  return { $or: [{ name: start }, { phone: start }] };
}

export async function onePage({ page, q, due }) {
  const wanted = [];
  if (q) wanted.push(...startingWith(q).$or);
  if (due) wanted.push(...owing.$or);
  const filter = wanted.length ? { $or: wanted } : {};
  const asked = PAGE_SIZE + 1;
  const rows = await students
    .find(filter, { projection: FIELDS })
    .sort({ name: 1, roll: 1 })
    .skip((page - 1) * PAGE_SIZE)
    .limit(asked)
    .toArray();
  return { students: rows.slice(0, PAGE_SIZE), page, more: rows.length > PAGE_SIZE };
}

export async function summary() {
  const [all, late] = await Promise.all([
    students.countDocuments(),
    students.find(owing).toArray(),
  ]);
  const rupees = late.reduce((sum, { tuition, books }) => sum + tuition + books, 0);
  return { students: all, owing: late.length, rupees };
}
