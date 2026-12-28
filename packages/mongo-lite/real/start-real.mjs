import { randomBytes } from "node:crypto";
import { BSON, MongoClient } from "mongodb";

// `start` of mongo-lite, on a real server: a new database for each call, gone when it closes.

export async function start({ seed = {} } = {}) {
  const base = new URL(process.env.MONGO_REAL_URL);
  const name = `both_${randomBytes(6).toString("hex")}`;
  base.pathname = `/${name}`;
  const client = await MongoClient.connect(base.href);
  const db = client.db(name);
  const all = BSON.EJSON.parse(typeof seed === "string" ? seed : JSON.stringify(seed));
  for (const [collection, given] of Object.entries(all)) {
    const { docs = [], indexes = [], validator } = Array.isArray(given) ? { docs: given } : given;
    await db.createCollection(collection, validator ? { validator } : {});
    if (indexes.length) await db.collection(collection).createIndexes(indexes);
    if (docs.length) await db.collection(collection).insertMany(docs);
  }
  return {
    url: base.href,
    find: async (collection, filter = {}) => BSON.EJSON.serialize(await db.collection(collection).find(BSON.EJSON.deserialize(filter)).toArray(), { relaxed: true }),
    close: async () => {
      await db.dropDatabase();
      await client.close();
    },
  };
}
export const control = () => {
  throw new Error("the comparison runs without the sandbox");
};
