// `boards` is the collection. One document is the board of one class:
//
//   { _id: "7B",
//     top: [{ name: "Tashi", score: 18 }, { name: "Meher", score: 15 }],
//     last: ["Meher", "Tashi"] }

/** One student has just finished: put { name, score } on the board of class `cls`. */
export async function addScore(boards, cls, { name, score }) {
  const board = await boards.findOne({ _id: cls });
  if (!board) return;
  const top = [...board.top, { name, score }]
    .sort((a, b) => b.score - a.score || (a.name < b.name ? -1 : 1))
    .slice(0, 5);
  const last = [...board.last, name].slice(-3);
  await boards.updateOne({ _id: cls }, { $set: { top, last } });
}
