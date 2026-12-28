import { readFileSync } from "node:fs";
import { setTimeout as pause } from "node:timers/promises";
import { inspect } from "./inspect.js";
import { keepLastWords } from "./last-words.js";

// What a line of day.txt asks the inspector to do at the open gate.
let thrown;
const works = {
  level: async (gate) => {
    await pause(5);
    return gate.level();
  },
  glance: (gate) => gate.level(),
  fail: async (gate, words) => {
    await pause(5);
    throw (thrown = new Error(words));
  },
  slip: (gate, words) => {
    throw (thrown = new Error(words));
  },
};

// Something goes wrong in the yard, where no try and no catch waits for it.
const yard = {
  timer: (words) => setTimeout(() => { throw new Error(words); }, 5),
  promise: (words) => { Promise.reject(new Error(words)); },
};

keepLastWords();

for (const line of readFileSync("day.txt", "utf8").split("\n").filter(Boolean)) {
  const [place, what, ...rest] = line.split(" ");
  const words = rest.join(" ");
  if (place === "yard") {
    yard[what](words);
    await pause(60);
    continue;
  }
  try {
    const answer = await inspect(place, (gate) => works[what](gate, words));
    console.log(`gate ${place} level: ${answer}`);
  } catch (error) {
    console.log(`not done: ${error.message}`);
    if (thrown !== undefined && error !== thrown) console.log("(this is not the error the work threw)");
    thrown = undefined;
  }
}
console.log("day over");
