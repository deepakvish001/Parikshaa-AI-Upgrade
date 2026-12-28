import { readFileSync } from "node:fs";
import { openFeed } from "./feed.js";
import { record } from "./record.js";
import { Recorder, ROOM } from "./recorder.js";

const night = JSON.parse(readFileSync(process.argv[2], "utf8"));
const feed = openFeed(night);
const recorders = night.recorders.map((settings) => new Recorder(settings));

let guard;
const noAnswer = new Promise((resolve) => (guard = setTimeout(resolve, 1000, "gives no answer")));
const answer = record(feed, recorders).then(
  () => "done",
  (error) => `failed, ${error?.code}${[feed, ...recorders].some((one) => one.brokenBy === error) ? "" : ", which is not the first error"}`,
);
const said = await Promise.race([answer, noAnswer]);
clearTimeout(guard);
console.log(`record(): ${said}`);

if (said !== "done") console.log(`feed: ${feed.destroyed ? "closed" : "still open"}`);
for (const recorder of recorders) {
  const state = said === "done" ? recorder.told(night.readings) : recorder.destroyed ? "closed" : "still open";
  const waiting = recorder.most <= ROOM ? `never more than ${ROOM} waiting` : `${recorder.most} waiting at once`;
  console.log(`${recorder.name}: ${state}, ${waiting}`);
}
process.exit();
