// `students` is the collection. One document looks like this:
//
//   { _id: 12, name: "Kamal Hansda", tests: [
//     { subject: "Maths", marks: 0, came: false },
//     { subject: "Science", marks: 33, came: true } ] }
//
// Each function gives a promise of a list of students with `_id`, `name` and `tests`,
// and in `tests` only the one test that was asked about.

/** Those who have `n` marks or more in `subject`. */
export async function atLeast(students, subject, n) {
  return students
    .find({ tests: { $elemMatch: { subject, marks: { $gte: n } } } }, { projection: { name: 1, tests: { $elemMatch: { marks: { $gte: n } } } } })
    .toArray();
}

/** Those who came to the test in `subject` and have fewer than `n` marks in it. */
export async function needHelp(students, subject, n) {
  return students
    .find({ tests: { $elemMatch: { subject, came: true, marks: { $lt: n } } } }, { projection: { name: 1, tests: { $elemMatch: { came: true, marks: { $lt: n } } } } })
    .toArray();
}
