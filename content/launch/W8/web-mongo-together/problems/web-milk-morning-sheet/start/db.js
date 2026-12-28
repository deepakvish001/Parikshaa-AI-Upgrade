import { setTimeout as wait } from "node:timers/promises";
import { AbstractCursor, Collection, MongoClient } from "mongodb";

// The database stands in another town: each call takes 20 ms to get there.
// (insertMany is not in the list: inside the driver it is a bulkWrite.)
const names = ["findOne", "insertOne", "updateOne", "updateMany", "replaceOne", "findOneAndUpdate", "findOneAndReplace", "deleteOne", "bulkWrite"];
for (const [type, slow] of [[Collection, names], [AbstractCursor, ["toArray"]]]) {
  for (const name of slow) {
    const real = type.prototype[name];
    type.prototype[name] = async function (...args) {
      await wait(20);
      return real.apply(this, args);
    };
  }
}

export const client = new MongoClient(process.env.MONGO_URL, { monitorCommands: true });
await client.connect();
export const db = client.db();

// Counts what really goes over the line to the database.
let sent = 0;
client.on("commandStarted", () => sent++);
export const callsSoFar = () => sent;
