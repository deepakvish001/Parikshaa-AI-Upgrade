import { EventEmitter } from "node:events";
import { readFileSync } from "node:fs";
import { openScreen, watchFeed } from "./screens.js";

const print = (line) => console.log(line);

// One feed for the whole day. The record book listens to it from the start.
const feed = new EventEmitter();
feed.on("level", (metres) => print(`record: ${metres} m`));
watchFeed(feed, print);

const closers = new Map();
const steps = {
  open: (name) => closers.set(name, openScreen(feed, name, print)),
  close: (name) => closers.get(name)(),
  level: (metres) => feed.emit("level", metres),
  gate: (state) => feed.emit("gate", state),
  error: (words) => feed.emit("error", new Error(words)),
  visits: (count) => {
    for (let i = 1; i <= Number(count); i += 1) {
      const close = openScreen(feed, `visitor ${i}`, print);
      close();
    }
  },
  count: () => print(`listeners: level ${feed.listenerCount("level")}, gate ${feed.listenerCount("gate")}`),
};

// The day's file has one step a line, such as "open dam" or "level 3.2".
for (const line of readFileSync(process.argv[2], "utf8").split("\n")) {
  if (line.trim() === "") continue;
  const [step, ...words] = line.trim().split(" ");
  steps[step](words.join(" "));
}
print("the day is over");
