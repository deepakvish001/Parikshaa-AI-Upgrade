export async function daySummary(pours, day) {
  const rows = await pours.find({ day: day }).toArray();
  const sum = (field) => rows.reduce((total, pour) => total + pour[field], 0);
  const litres = rows.map((pour) => pour.litres);
  return {
    day,
    litres: sum("litres"),
    pours: rows.length,
    averageFat: rows.length ? sum("fat") / rows.length : 0,
    least: rows.length ? Math.min(...litres) : 0,
    most: rows.length ? Math.max(...litres) : 0,
  };
}
