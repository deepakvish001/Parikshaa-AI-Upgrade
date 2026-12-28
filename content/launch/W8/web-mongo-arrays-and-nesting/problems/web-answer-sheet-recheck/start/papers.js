// `papers` is the collection. One document is one paper of one class:
//
//   { _id: "7B Maths",
//     rows: [{ roll: 4, marks: 31 }, { roll: 9, absent: true }] }

/** Gives one student other marks. A promise of true, or of false when there is no such paper or roll. */
export async function correct(papers, id, roll, marks) {
  await papers.updateOne({ _id: id }, { $set: { "rows.0.marks": marks } });
  return true;
}

/** Every row of the paper gets `shown: true`. */
export async function showAll(papers, id) {
  // your work
}

/** Everybody with marks from `from` up to, but not with, `to` gets `to`. */
export async function grace(papers, id, from, to) {
  // your work
}
