import { MongoClient } from "mongodb";

// The shop's database, with a meter at its door: every command that goes in is one trip.
const client = new MongoClient(process.env.MONGO_URL, { monitorCommands: true });
export const db = client.db();

export const meter = { trips: 0 };
client.on("commandStarted", () => meter.trips++);
