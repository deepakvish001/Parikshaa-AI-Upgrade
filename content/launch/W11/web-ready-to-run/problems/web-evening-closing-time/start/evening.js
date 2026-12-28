import { once } from "node:events";
import { Agent, request } from "node:http";
import { connect } from "node:net";
import { setTimeout as wait } from "node:timers/promises";
import { closeWhenTold } from "./closing.js";
import { openDatabase } from "./database.js";
import { openDesk } from "./desk.js";

// Plays one evening at the desk: node evening.js one-label
const EVENINGS = {
  "one-label": { labels: [4], signals: ["SIGTERM"] },
  "nobody-there": { labels: [], waiting: true, signals: ["SIGTERM"] },
  "paper-jam": { labels: [5, 13], signals: ["SIGTERM"], limitMs: 400 },
  "same-line": { labels: [6, 7], keepLine: true, signals: ["SIGTERM"] },
  "told-twice": { labels: [8], signals: ["SIGTERM", "SIGTERM"] },
  "ctrl-c": { labels: [9, 10], signals: ["SIGINT"] },
  "book-stuck": { labels: [11], signals: ["SIGTERM"], stuck: true, limitMs: 400 },
};
const { labels, signals, waiting = false, keepLine = false, stuck = false, limitMs = 2000 } = EVENINGS[process.argv[2]];

const database = openDatabase({ stuck });
const server = openDesk(database);
closeWhenTold(server, database, limitMs);
server.listen(0, "127.0.0.1");
await once(server, "listening");
const { port } = server.address();
const agent = new Agent({ keepAlive: waiting || keepLine });

const report = Object.fromEntries(labels.map((label) => [`label ${label}`, "cut off"]));
process.on("exit", () => {
  const closed = database.timesClosed > 1 ? `closed ${database.timesClosed} times` : database.state;
  for (const [who, what] of Object.entries({ ...report, database: closed })) console.log(`${who}: ${what}`);
});

function ask(method, path) {
  const asked = request({ port, host: "127.0.0.1", method, path, agent });
  asked.on("error", () => {});
  asked.end();
  return once(asked, "response").then(([answer]) => answer);
}

// A caller whose line stays open, though the answer came long ago.
if (waiting) (await ask("GET", "/")).resume();
// Each label is under way once its first half is here.
for (const label of labels) {
  const answer = await ask("POST", `/labels/${label}`);
  let text = "";
  answer.setEncoding("utf8").on("error", () => {});
  answer.on("data", (piece) => (text += piece));
  answer.on("end", () => (report[`label ${label}`] = text.endsWith("Kollam\n") ? "whole" : "cut off"));
}
await wait(20);

setTimeout(() => {
  console.log("three seconds later the desk is still not closed");
  process.exit(9);
}, 3000).unref();
for (const signal of signals) {
  process.kill(process.pid, signal);
  await wait(40);
}

if (labels.length > 0) {
  const late = connect(port, "127.0.0.1");
  late.on("connect", () => (report["late caller"] = "let in") && late.destroy());
  late.on("error", () => (report["late caller"] = "turned away"));
}
