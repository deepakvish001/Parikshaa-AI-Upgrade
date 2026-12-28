import { MongoClient } from "mongodb";

// The shop's database, with a meter at its door. It writes down each command that goes in.
const client = new MongoClient(process.env.MONGO_URL, { monitorCommands: true });
export const db = client.db();

let sent = [];
let [taken, written, held] = [0, 0, 0];
client.on("commandStarted", ({ command }) => sent.push(command));
export const startMeter = () => ([sent, taken, written, held] = [[], 0, 0, 0]);

// Claims that have come out of the database and are not yet written down: so many the program holds.
client.on("commandSucceeded", ({ reply }) => {
  if (!reply.cursor?.ns?.endsWith(".claims")) return;
  taken += (reply.cursor.firstBatch ?? reply.cursor.nextBatch).length;
  held = Math.max(held, taken - written);
});
export const lineWritten = () => written++;

// Later it asks MongoDB how those commands are answered, by a door of its own.
const asker = new MongoClient(process.env.MONGO_URL).db();

/** What the commands since startMeter cost: trips, the claims that were looked at to find those of the month, and the most that were held at once. */
export async function readMeter() {
  const trips = sent.length;
  let looked = 0;
  for (const { lsid, $db, $clusterTime, ...command } of sent) {
    if ((command.find ?? command.aggregate ?? command.count) !== "claims") continue;
    const explain = await asker.command({ explain: command, verbosity: "executionStats" });
    looked += (explain.queryPlanner ? explain : explain.stages[0].$cursor).executionStats.totalDocsExamined;
  }
  return { trips, looked, held };
}
