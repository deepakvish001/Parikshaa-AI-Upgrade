import { db } from "./db.js";

const pours = db.collection("pours");

// Stores the lines of a sheet, each { slip, member, litres }.
// Gives { added, already, refused }: two numbers and a list of slips.
export async function saveSheet(centre, lines) {
  const refused = [];
  let added = 0;

  for (const { slip, member, litres } of lines) {
    if (litres <= 0) {
      refused.push(slip);
      continue;
    }
    await pours.insertOne({ _id: slip, centre, member, litres });
    added++;
  }

  return { added, already: 0, refused };
}
