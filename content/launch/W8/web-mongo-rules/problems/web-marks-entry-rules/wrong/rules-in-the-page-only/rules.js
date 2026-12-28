// One document of the collection `marks`:
//
//   { roll: 14, subject: "Maths", marks: 35, max: 50 }

const subjects = ["Maths", "Science", "Hindi", "English"];

/** Runs at every start, before the first request. The collection is there already. */
export async function makeRules(db) {
}

/** For the page only. null, or { error, field } when there are more marks than `max`. */
export function checkEntry({ roll, subject, marks, max }) {
  if (!Number.isInteger(roll) || roll < 1) return { error: "The roll number is wrong", field: "roll" };
  if (!subjects.includes(subject)) return { error: "There is no such subject", field: "subject" };
  if (!Number.isInteger(max) || max < 1 || max > 100) return { error: "The paper's marks are wrong", field: "max" };
  if (!Number.isInteger(marks) || marks < 0 || marks > max) return { error: "The marks are wrong", field: "marks" };
  return null;
}

/** The status for an error: 422 when the database refused the entry by its rules, else 500. */
export function statusFor(err) {
  return err.code === 121 ? 422 : 500;
}
