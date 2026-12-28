import { connect } from "./mongo.js";

export async function takePrices(lines) {
  const client = await connect();
  const parts = client.db().collection("parts");

  let changed = 0;
  let same = 0;
  const unknown = [];
  for (const { part, price } of lines) {
    const result = await parts.updateOne({ _id: part }, { $set: { price } });
    if (result.matchedCount === 0) unknown.push(part);
    else if (result.modifiedCount === 0) same++;
    else changed++;
  }

  await client.close();
  return { changed, same, unknown };
}

export async function onePart(id) {
  const client = await connect();
  const part = await client.db().collection("parts").findOne({ _id: id });
  await client.close();
  return part;
}
