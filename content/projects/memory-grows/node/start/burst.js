// A whole season in one second, for trying out. It is finished: it only calls your code, as the server does.
import { setFlagsFromString } from "node:v8";
import { runInNewContext } from "node:vm";
import { Phone } from "./phone.js";

setFlagsFromString("--expose-gc");
const cleanUp = runInNewContext("gc");

/** What the program holds, in MB, after everything that nobody can reach any more was thrown away. */
export function memory() {
  cleanUp();
  const { heapUsed, external } = process.memoryUsage();
  return Math.round((heapUsed + external) / 1024 / 1024);
}

const long = (i, size) => Buffer.alloc(size, `${i} `).toString();

export const bursts = {
  // One match with 50,000 events of 2,000 letters.
  events(live) {
    live.open("season");
    for (let i = 1; i <= 50_000; i++) live.say("season", long(i, 2_000));
  },
  // 100 matches, and in each of them 500 phones look in and go again.
  phones(live) {
    for (let i = 0; i < 50_000; i++) {
      const [match, phone] = [`m${Math.floor(i / 500)}`, new Phone(`p${i}`)];
      if (i % 500 === 0) live.open(match);
      live.join(match, phone);
      live.leave(match, phone);
    }
  },
  // 50,000 phones come, and go without a word. An event follows each thousand of them.
  lost(live) {
    live.open("season");
    for (let i = 1; i <= 50_000; i++) {
      const phone = new Phone(`p${i}`);
      live.join("season", phone);
      phone.on = false;
      if (i % 1_000 === 0) live.say("season", "four runs");
    }
  },
  // 20,000 fans want a card.
  cards(live) {
    for (let i = 1; i <= 20_000; i++) live.card(`fan ${i}`);
  },
  // 20,000 matches are played, one after the other.
  matches(live) {
    for (let i = 1; i <= 20_000; i++) {
      live.open(`m${i}`);
      live.say(`m${i}`, long(i, 5_000));
      live.close(`m${i}`);
    }
  },
};
