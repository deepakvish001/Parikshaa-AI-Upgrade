// One document of the collection `marks`:
//
//   { roll: 14, subject: "Maths", marks: 35, max: 50 }

/** Runs at every start, before the first request. The collection is there already. */
export async function makeRules(db) {
}

/** For the page only. null, or { error, field } when there are more marks than `max`. */
export function checkEntry(entry) {
  return null;
}

/** The status for an error: 422 when the database refused the entry by its rules, else 500. */
export function statusFor(err) {
  return 500;
}
