import { MongoClient } from "mongodb";
import { far } from "./far.js";

// The shop's database, with a meter at its door: every command that goes in is one trip.
const client = new MongoClient(await far(process.env.MONGO_URL), { monitorCommands: true, maxConnecting: 5 });
export const db = client.db();

export const meter = { trips: 0 };
client.on("commandStarted", () => meter.trips++);
