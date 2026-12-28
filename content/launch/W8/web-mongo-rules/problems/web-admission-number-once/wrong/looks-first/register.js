// `students` is the collection. One document looks like this:
//
//   { admissionNo: "2026/118", name: "Nandini Hegde", phone: "98450 00118" }

/** Runs at every start of the program, before the first request. */
export async function makeRules(students) {
}

/**
 * Saves one new student. A promise of null when the student is saved,
 * or of "admissionNo" or "phone" when another student has it already.
 */
export async function admit(students, student) {
  if (await students.findOne({ admissionNo: student.admissionNo })) return "admissionNo";
  if (await students.findOne({ phone: student.phone })) return "phone";
  await students.insertOne(student);
  return null;
}
