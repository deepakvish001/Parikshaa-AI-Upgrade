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
  const good = []; // { row, student }: each student keeps the number of the row

  rows.forEach((student, i) => {
    if (student.name) good.push({ row: i + 1, student });
    else refused.push({ row: i + 1, why: "no name" });
  });
  if (good.length === 0) return { added: 0, refused };

  try {
    const students = good.map((g) => g.student);
    const { insertedCount } = await register.insertMany(students, { ordered: false });
    return { added: insertedCount, refused };
  } catch (err) {
    if (err.code !== 11000) throw err;
    for (const { index } of err.writeErrors) {
      refused.push({ row: good[index].row, why: "taken" });
    }
    return { added: err.insertedCount, refused };
  }
}
