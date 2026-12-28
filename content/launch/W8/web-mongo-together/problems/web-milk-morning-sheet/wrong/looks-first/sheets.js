import { db } from "./db.js";

const pours = db.collection("pours");

// Stores the lines of a sheet, each { slip, member, litres }.
// Gives { added, already, refused }: two numbers and a list of slips.
export async function saveSheet(centre, lines) {
  const refused = lines.filter((line) => line.litres <= 0).map((line) => line.slip);
  const good = lines.filter((line) => line.litres > 0);
  if (good.length === 0) return { added: 0, already: 0, refused };

  const slips = good.map((line) => line.slip);
  const there = await pours.find({ _id: { $in: slips } }).toArray();
  const known = new Set(there.map((pour) => pour._id));

  const fresh = good.filter((line) => !known.has(line.slip));
  if (fresh.length > 0) {
    await pours.insertMany(fresh.map(({ slip, member, litres }) => ({ _id: slip, centre, member, litres })));
  }

  return { added: fresh.length, already: known.size, refused };
}
