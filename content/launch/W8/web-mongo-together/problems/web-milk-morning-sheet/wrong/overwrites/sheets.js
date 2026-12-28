import { db } from "./db.js";

const pours = db.collection("pours");

// Stores the lines of a sheet, each { slip, member, litres }.
// Gives { added, already, refused }: two numbers and a list of slips.
export async function saveSheet(centre, lines) {
  const refused = lines.filter((line) => line.litres <= 0).map((line) => line.slip);
  const good = lines.filter((line) => line.litres > 0);
  if (good.length === 0) return { added: 0, already: 0, refused };

  const writes = good.map(({ slip, member, litres }) => ({
    updateOne: { filter: { _id: slip }, update: { $set: { centre, member, litres } }, upsert: true },
  }));
  const { upsertedCount, matchedCount } = await pours.bulkWrite(writes, { ordered: false });

  return { added: upsertedCount, already: matchedCount, refused };
}
