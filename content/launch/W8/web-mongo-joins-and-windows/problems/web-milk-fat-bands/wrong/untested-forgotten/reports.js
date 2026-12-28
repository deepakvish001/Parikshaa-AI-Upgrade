const EDGES = [3, 3.5, 4.5, 6, 10];

// The milk of one day by its fat. "pours" is the collection.
export async function fatBands(pours, day) {
  const line = async (from, to, filter) => {
    const [sums] = await pours
      .aggregate([
        { $match: { day: day, ...filter } },
        { $group: { _id: null, pours: { $sum: 1 }, litres: { $sum: "$litres" } } },
      ])
      .toArray();
    return { from, to, pours: sums?.pours ?? 0, litres: sums?.litres ?? 0 };
  };
  const lines = [];
  for (let i = 0; i < EDGES.length - 1; i++) {
    lines.push(await line(EDGES[i], EDGES[i + 1], { fat: { $gte: EDGES[i], $lt: EDGES[i + 1] } }));
  }
  lines.push(await line(null, null, { $or: [{ fat: { $lt: EDGES[0] } }, { fat: { $gte: EDGES.at(-1) } }] }));
  return lines;
}
