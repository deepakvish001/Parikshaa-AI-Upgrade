import { MongoBulkWriteError } from "mongodb";
import { db } from "./db.js";

const pours = db.collection("pours");

// Stores the lines of a sheet, each { slip, member, litres }.
// Gives { added, already, refused }: two numbers and a list of slips.
export async function saveSheet(centre, lines) {
  const refused = lines.filter((line) => line.litres <= 0).map((line) => line.slip);
  const good = lines.filter((line) => line.litres > 0);
  if (good.length === 0) return { added: 0, already: 0, refused };

  const writes = good.map(({ slip, member, litres }) => ({
    insertOne: { document: { _id: slip, centre, member, litres } },
  }));

  let added;
  try {
    added = (await pours.bulkWrite(writes, { ordered: false })).insertedCount;
  } catch (err) {
    // 11000: this _id is there already. Anything else is a real error.
    if (!(err instanceof MongoBulkWriteError) || err.writeErrors.some((e) => e.code !== 11000)) throw err;
    added = err.insertedCount;
  }

  return { added, already: good.length - added, refused };
}
