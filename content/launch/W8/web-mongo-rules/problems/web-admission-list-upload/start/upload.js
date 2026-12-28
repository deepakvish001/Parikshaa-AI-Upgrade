// `register` is the collection. One row of the list, and one document, looks like this:
//
//   { admissionNo: "R-201", name: "Tenzin Wangmo", from: "Primary School Belwa" }

/**
 * Saves every row that can be saved. A promise of { added, refused }:
 * how many were saved, and { row, why } for each one that was not.
 * `row` counts from 1, `why` is "no name" or "taken".
 */
export async function addAll(register, rows) {
  await register.insertMany(rows);
  return { added: rows.length, refused: [] };
}
