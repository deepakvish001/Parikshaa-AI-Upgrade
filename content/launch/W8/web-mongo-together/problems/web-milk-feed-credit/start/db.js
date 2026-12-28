import { setTimeout as wait } from "node:timers/promises";
import { AbstractCursor, Collection, MongoClient } from "mongodb";

// The database stands in another town: each call takes 20 ms to get there.
// (insertMany is not in the list: inside the driver it is a bulkWrite.)
const calls = ["findOne", "insertOne", "updateOne", "updateMany", "replaceOne", "findOneAndUpdate", "findOneAndReplace", "deleteOne", "bulkWrite"];
for (const [type, names] of [[Collection, calls], [AbstractCursor, ["toArray"]]]) {
  for (const name of names) {
    const real = type.prototype[name];
    type.prototype[name] = async function (...args) {
      await wait(20);
      return real.apply(this, args);
    };
  }
}

export const client = new MongoClient(process.env.MONGO_URL);
await client.connect();
export const db = client.db();
