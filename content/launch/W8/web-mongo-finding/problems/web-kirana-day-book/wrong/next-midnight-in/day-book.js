const DAY_MS = 24 * 60 * 60 * 1000;

// The sales of one Indian day. `day` is a text such as "2026-11-03".
export async function salesOfDay(sales, day) {
  const start = new Date(`${day}T00:00:00+05:30`);
  const next = new Date(start.getTime() + DAY_MS);

  return sales
    .find({ at: { $gte: start, $lte: next } })
    .project({ _id: 0, item: 1, paise: 1, at: 1 })
    .toArray();
}
