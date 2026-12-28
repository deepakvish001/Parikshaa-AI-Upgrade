import { MongoClient } from "mongodb";

// The shop's database, with a meter at its door. It writes down each command that goes in.
const client = new MongoClient(process.env.MONGO_URL, { monitorCommands: true });
export const db = client.db();

let sent = [];
client.on("commandStarted", ({ command }) => sent.push(command));
export const startMeter = () => (sent = []);

// Later it asks MongoDB how those commands are answered, by a door of its own.
const asker = new MongoClient(process.env.MONGO_URL).db();

/** All stages of a plan in one list, from the top down. */
const stagesOf = (stage) => (stage ? [stage, ...(stage.inputStages ?? [stage.inputStage]).flatMap(stagesOf)] : []);

/** For a sorted $or MongoDB walks the index once for each side and merges the two. The meter asks for each side by itself. */
function sidesOf({ lsid, $db, $clusterTime, ...command }) {
  const sides = command.find && command.sort && Object.keys(command.filter ?? {}).join() === "$or" ? command.filter.$or : null;
  return sides ? sides.map((filter) => ({ ...command, filter })) : [command];
}

/** What the commands since startMeter cost: trips, and for each question the index, its stages, keys and documents. */
export async function readMeter() {
  const trips = sent.length;
  const queries = [];
  for (const command of sent.flatMap(sidesOf)) {
    if (!["find", "aggregate", "count", "distinct"].includes(Object.keys(command)[0])) continue;
    const explain = await asker.command({ explain: command, verbosity: "executionStats" });
    const { queryPlanner, executionStats } = explain.queryPlanner ? explain : explain.stages[0].$cursor;
    const stages = stagesOf(queryPlanner.winningPlan.queryPlan ?? queryPlanner.winningPlan);
    queries.push({
      index: stages.find((stage) => stage.indexName)?.indexName ?? null,
      stages: stages.map(({ stage }) => stage),
      keys: executionStats.totalKeysExamined,
      looked: executionStats.totalDocsExamined,
      given: executionStats.nReturned,
    });
  }
  return { trips, looked: queries.reduce((sum, query) => sum + query.looked, 0), queries };
}
