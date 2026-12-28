import { db } from "./db.js";

const indexesOf = async (name) => (await db.collection(name).indexes()).filter((index) => index.name !== "_id_");

/** How many documents the largest index holds, and what each of them holds. */
export async function largestIndex(name) {
  const indexes = [];
  for (const { key, partialFilterExpression = {} } of await indexesOf(name)) {
    indexes.push({ key, holds: await db.collection(name).countDocuments(partialFilterExpression) });
  }
  return { largest: Math.max(0, ...indexes.map(({ holds }) => holds)), indexes };
}

/** The ids that a sweep would leave, so many minutes from now. It goes by the rule of MongoDB: the date in the field, and the seconds of the index. */
export async function leftBySweep(name, minutes) {
  const documents = await db.collection(name).find().sort({ _id: 1 }).toArray();
  const sweeps = (await indexesOf(name)).filter((index) => index.expireAfterSeconds !== undefined);
  const isGone = (document) =>
    sweeps.some(({ key, expireAfterSeconds }) => {
      const date = document[Object.keys(key)[0]];
      return date instanceof Date && date.getTime() + expireAfterSeconds * 1000 <= Date.now() + minutes * 60000;
    });
  return documents.filter((document) => !isGone(document)).map(({ _id }) => _id);
}
