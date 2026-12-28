// The sales of one Indian day. `day` is a text such as "2026-11-03".
export async function salesOfDay(sales, day) {
  const start = new Date(`${day}T00:00:00+05:30`);
  const end = new Date(`${day}T23:59:59+05:30`);

  return sales
    .find({ at: { $gte: start, $lte: end } })
    .project({ _id: 0, item: 1, paise: 1, at: 1 })
    .toArray();
}
