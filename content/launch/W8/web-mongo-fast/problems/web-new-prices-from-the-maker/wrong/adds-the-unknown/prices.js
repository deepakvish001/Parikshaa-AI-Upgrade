import { connect } from "./mongo.js";

let opening;

async function parts() {
  opening ??= connect();
  const client = await opening;
  return client.db().collection("parts");
}

export async function takePrices(lines) {
  // The last line of a part wins.
  const prices = new Map(lines.map(({ part, price }) => [part, price]));
  if (prices.size === 0) return { changed: 0, same: 0, unknown: [] };

  const collection = await parts();
  const found = await collection.find({ _id: { $in: [...prices.keys()] } }, { projection: { _id: 1 } }).toArray();
  const known = new Set(found.map(({ _id }) => _id));

  const { matchedCount, modifiedCount } = await collection.bulkWrite(
    [...prices].map(([_id, price]) => ({ updateOne: { filter: { _id }, update: { $set: { price } }, upsert: true } })),
    { ordered: false },
  );

  return {
    changed: modifiedCount,
    same: matchedCount - modifiedCount,
    unknown: [...prices.keys()].filter((part) => !known.has(part)),
  };
}

export async function onePart(id) {
  const collection = await parts();
  return collection.findOne({ _id: id });
}
