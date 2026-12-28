import { existsSync, writeFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";
import { AbstractCursor, ClientSession, Collection, MongoClient } from "mongodb";

// The database stands in another town: each call takes 20 ms to get there.
// (insertMany is not in the list: inside the driver it is a bulkWrite.)
const reads = ["findOne"];
const writes = ["insertOne", "updateOne", "updateMany", "replaceOne", "findOneAndUpdate", "findOneAndReplace", "findOneAndDelete", "deleteOne", "deleteMany", "bulkWrite"];

// The power cut. With CUT_AT=2 the second write never reaches the database, and from then on
// no call does, until the program is started again. It happens once: cut.txt remembers it.
const cutAt = existsSync("cut.txt") ? Infinity : Number(process.env.CUT_AT ?? Infinity);
let written = 0;
let dark = false;

for (const [type, names] of [[Collection, [...reads, ...writes]], [AbstractCursor, ["toArray", "next"]]]) {
  for (const name of names) {
    const real = type.prototype[name];
    type.prototype[name] = async function (...args) {
      await wait(20);
      if (dark) throw new Error("power cut: no way to the database");
      if (writes.includes(name)) {
        const before = written;
        written += name === "bulkWrite" ? args[0].length : 1; // a bulkWrite is as many writes as it holds
        if (written >= cutAt) {
          dark = true;
          writeFileSync("cut.txt", "The power went off once.\n");
          const through = cutAt - 1 - before;
          if (through > 0) await real.call(this, args[0].slice(0, through), args[1]);
          throw new Error("power cut: no way to the database");
        }
      }
      return real.apply(this, args);
    };
  }
}

// Transactions need a replica set. This hosting gives a single server.
ClientSession.prototype.startTransaction = function () {
  throw new Error("transactions are not possible on this hosting: it is a single server");
};

const client = new MongoClient(process.env.MONGO_URL);
await client.connect();
export const db = client.db();
