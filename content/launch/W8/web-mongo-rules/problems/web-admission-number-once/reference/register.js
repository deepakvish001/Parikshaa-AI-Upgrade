// `students` is the collection. One document looks like this:
//
//   { admissionNo: "2026/118", name: "Nandini Hegde", phone: "98450 00118" }

/** Runs at every start of the program, before the first request. */
export async function makeRules(students) {
  await students.createIndex({ admissionNo: 1 }, { unique: true });
  await students.createIndex({ phone: 1 }, { unique: true });
}

/**
 * Saves one new student. A promise of null when the student is saved,
 * or of "admissionNo" or "phone" when another student has it already.
 */
export async function admit(students, student) {
  try {
    await students.insertOne(student);
    return null;
  } catch (err) {
    if (err.code !== 11000) throw err;
    return Object.keys(err.keyPattern)[0];
  }
}
