import { BSON, MongoClient } from "mongodb";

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

/** What the commands since startMeter cost: trips, bytes sent, documents looked at, and the same for each question by itself. */
export async function readMeter() {
  const trips = sent.length;
  const queries = [];
  for (const { lsid, $db, $clusterTime, ...command } of sent) {
    if (!["find", "aggregate", "count", "distinct"].includes(Object.keys(command)[0])) continue;
    const explain = await asker.command({ explain: command, verbosity: "executionStats" });
    const { queryPlanner, executionStats } = explain.queryPlanner ? explain : explain.stages[0].$cursor;
    const stages = stagesOf(queryPlanner.winningPlan.queryPlan ?? queryPlanner.winningPlan);
    queries.push({
      asked: `${Object.keys(command)[0]} ${Object.values(command)[0]}`,
      sent: BSON.calculateObjectSize(command),
      index: stages.find((stage) => stage.indexName)?.indexName ?? null,
      stages: stages.map(({ stage }) => stage),
      keys: executionStats.totalKeysExamined,
      looked: executionStats.totalDocsExamined,
      given: executionStats.nReturned,
    });
  }
  return { trips, sent: queries.reduce((sum, query) => sum + query.sent, 0), looked: queries.reduce((sum, query) => sum + query.looked, 0), queries };
}
