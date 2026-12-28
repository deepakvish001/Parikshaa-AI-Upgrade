import { setTimeout as wait } from "node:timers/promises";
import { AbstractCursor, ClientSession, Collection, MongoClient, MongoServerError } from "mongodb";

// The database stands in another town: each call takes 20 ms to get there.
// (insertMany is not in the list: inside the driver it is a bulkWrite.)
const reads = ["findOne"];
const writes = ["insertOne", "updateOne", "updateMany", "replaceOne", "findOneAndUpdate", "findOneAndReplace", "findOneAndDelete", "deleteOne", "deleteMany", "bulkWrite"];

// The line is not always good. Each of these happens once, and only when a check asks for it:
// BAD_LINE=write-3   the third write does not get through
// BAD_LINE=commit    the database turns the first commit down, as it does when it is changing servers
const badLine = process.env.BAD_LINE;
let written = 0;
let commits = 0;

for (const [type, names] of [[Collection, [...reads, ...writes]], [AbstractCursor, ["toArray"]]]) {
  for (const name of names) {
    const real = type.prototype[name];
    type.prototype[name] = async function (...args) {
      await wait(20);
      if (writes.includes(name) && ++written === 3 && badLine === "write-3") throw new Error("the line to the database is down");
      return real.apply(this, args);
    };
  }
}

const commit = ClientSession.prototype.commitTransaction;
ClientSession.prototype.commitTransaction = async function (...args) {
  if (++commits === 1 && badLine === "commit") {
    await this.abortTransaction();
    throw new MongoServerError({ message: "the commit was turned down", code: 251, errorLabels: ["TransientTransactionError"] });
  }
  return commit.apply(this, args);
};

export const client = new MongoClient(process.env.MONGO_URL);
await client.connect();
export const db = client.db();
