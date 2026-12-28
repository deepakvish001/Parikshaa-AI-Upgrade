const EDGES = [3, 3.5, 4.5, 6, 10];

// The milk of one day by its fat. "pours" is the collection.
export async function fatBands(pours, day) {
  const rows = await pours
    .aggregate([
      { $match: { day: day } },
      {
        $bucket: {
          groupBy: "$fat",
          boundaries: EDGES,
          default: "rest",
          output: { pours: { $sum: 1 }, litres: { $sum: "$litres" } },
        },
      },
    ])
    .toArray();
  const rest = rows.find((row) => row._id === "rest") ?? { pours: 0, litres: 0 };
  return [
    ...rows
      .filter((row) => row._id !== "rest")
      .map(({ _id, pours, litres }) => ({ from: _id, to: EDGES[EDGES.indexOf(_id) + 1], pours, litres })),
    { from: null, to: null, pours: rest.pours, litres: rest.litres },
  ];
}
