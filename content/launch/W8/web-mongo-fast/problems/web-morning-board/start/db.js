import { BSON, MongoClient } from "mongodb";

// The shop's database, with a meter at its door: what goes in, and what comes out.
const client = new MongoClient(process.env.MONGO_URL, { monitorCommands: true });
export const db = client.db();

export const meter = { trips: 0, documents: 0, bytes: 0 };
export const startMeter = () => Object.assign(meter, { trips: 0, documents: 0, bytes: 0 });

client.on("commandStarted", () => meter.trips++);
client.on("commandSucceeded", ({ reply }) => {
  for (const document of reply.cursor?.firstBatch ?? reply.cursor?.nextBatch ?? []) {
    meter.documents++;
    meter.bytes += BSON.calculateObjectSize(document);
  }
});
