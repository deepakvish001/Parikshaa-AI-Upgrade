import { setTimeout as sleep } from "node:timers/promises";
import { MongoClient } from "mongodb";

export const meter = { trips: 0, opened: 0 };

/** Opens a new client. The database is in another building, so it takes a moment. */
export async function connect() {
  meter.opened++;
  const client = new MongoClient(process.env.MONGO_URL, { monitorCommands: true });
  client.on("commandStarted", ({ commandName }) => {
    if (commandName !== "endSessions") meter.trips++;
  });
  await sleep(60);
  return client.connect();
}
