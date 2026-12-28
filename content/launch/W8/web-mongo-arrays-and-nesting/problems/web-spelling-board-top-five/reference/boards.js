// `boards` is the collection. One document is the board of one class:
//
//   { _id: "7B",
//     top: [{ name: "Tashi", score: 18 }, { name: "Meher", score: 15 }],
//     last: ["Meher", "Tashi"] }

/** One student has just finished: put { name, score } on the board of class `cls`. */
export async function addScore(boards, cls, { name, score }) {
  await boards.updateOne(
    { _id: cls },
    {
      $push: {
        top: { $each: [{ name, score }], $sort: { score: -1, name: 1 }, $slice: 5 },
        last: { $each: [name], $slice: -3 },
      },
    },
  );
}
