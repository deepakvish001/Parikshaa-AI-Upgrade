import { readFile } from "node:fs";
import { atOnce, later, soon } from "./notices.js";

// What each first word of plan.txt does. `say` prints the text of its line.
const words = {
  now: (say) => say(),
  promise: (say) => { Promise.resolve().then(say); },
  chain: (say) => {
    let steps = Promise.resolve();
    for (let i = 0; i < 8; i += 1) steps = steps.then(() => {});
    steps.then(say);
  },
  round: async (say, name) => {
    console.log(`${name} sets out`);
    await null;
    console.log(`${name} is back`);
  },
  atOnce: (say) => atOnce(say),
  soon: (say) => soon(say),
  later: (say) => later(say),
};

// "later tea > promise soup, atOnce rope": the notice prints tea, then does the two calls behind ">".
function perform(line) {
  const [call, inside] = line.split(" > ");
  const [word, ...rest] = call.trim().split(" ");
  const text = rest.join(" ");
  const say = () => {
    console.log(text);
    if (inside !== undefined) inside.split(", ").forEach(perform);
  };
  words[word](say, text);
}

readFile("plan.txt", "utf8", (error, plan) => {
  if (error) throw error;
  plan.split("\n").filter(Boolean).forEach(perform);
});
