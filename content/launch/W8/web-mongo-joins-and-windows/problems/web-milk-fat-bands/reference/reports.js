// Each band goes from one edge up to, but not including, the next.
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

  // Only bands with a pour have come. Each has its lower edge as _id.
  const found = new Map(rows.map(({ _id, ...sums }) => [_id, sums]));
  const line = (key, from, to) => ({ from, to, ...(found.get(key) ?? { pours: 0, litres: 0 }) });
  const bands = EDGES.slice(0, -1).map((from, i) => line(from, from, EDGES[i + 1]));
  return [...bands, line("rest", null, null)];
}
