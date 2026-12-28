import { db } from "./db.js";

const pours = db.collection("pours");

// Stores the lines of a sheet, each { slip, member, litres }.
// Gives { added, already, refused }: two numbers and a list of slips.
export async function saveSheet(centre, lines) {
  const refused = [];
  let added = 0;
  let already = 0;

  for (const { slip, member, litres } of lines) {
    if (litres <= 0) {
      refused.push(slip);
      continue;
    }
    const { upsertedCount } = await pours.updateOne({ _id: slip }, { $setOnInsert: { centre, member, litres } }, { upsert: true });
    if (upsertedCount === 1) added++;
    else already++;
  }

  return { added, already, refused };
}
