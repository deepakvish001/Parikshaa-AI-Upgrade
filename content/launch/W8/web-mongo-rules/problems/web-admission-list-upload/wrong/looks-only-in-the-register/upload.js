// `register` is the collection. One row of the list, and one document, looks like this:
//
//   { admissionNo: "R-201", name: "Tenzin Wangmo", from: "Primary School Belwa" }

/**
 * Saves every row that can be saved. A promise of { added, refused }:
 * how many were saved, and { row, why } for each one that was not.
 * `row` counts from 1, `why` is "no name" or "taken".
 */
export async function addAll(register, rows) {
  const refused = [];
  const good = [];
  const numbers = rows.map((student) => student.admissionNo);
  const there = await register.find({ admissionNo: { $in: numbers } }).toArray();
  const taken = new Set(there.map((student) => student.admissionNo));

  rows.forEach((student, i) => {
    if (!student.name) refused.push({ row: i + 1, why: "no name" });
    else if (taken.has(student.admissionNo)) refused.push({ row: i + 1, why: "taken" });
    else good.push(student);
  });
  if (good.length === 0) return { added: 0, refused };

  const { insertedCount } = await register.insertMany(good, { ordered: false });
  return { added: insertedCount, refused };
}
