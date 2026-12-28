export const today = process.env.TODAY ?? new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

// Marks of the last weekly test, out of 25. null: not written yet.
export const students = [
  { roll: 4, name: "Aftab Khan", marks: 21 },
  { roll: 7, name: "Ritu Saxena", marks: null },
  { roll: 12, name: "Peter Minz", marks: 17 },
  { roll: 15, name: "Lata Joshi", marks: null },
];

export const remarks = [
  { id: 1, date: "2026-11-09", roll: 12, text: "Very good answer on friction", call: false },
  { id: 2, date: "2026-11-09", roll: 4, text: "Practical file is missing", call: true },
];

export const findStudent = (roll) => students.find((student) => student.roll === Number(roll));
