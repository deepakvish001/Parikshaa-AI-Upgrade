import { readFileSync } from "node:fs";
import { workAtGate } from "./gates.js";

const print = (line) => console.log(line);
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// "east Asha", "east Asha stuck" or "east Asha meets Bhim"
async function order(text) {
  const [gate, keeper, how, other] = text.trim().split(" ");
  try {
    const answer = await workAtGate(gate, keeper, async () => {
      print(`${keeper} begins at ${gate}`);
      if (how === "meets") order(`${gate} ${other}`);
      await pause(20);
      if (how === "stuck") throw Object.assign(new Error("the wheel is stuck"), { code: "STUCK" });
      return `${gate} is oiled`;
    });
    print(`${keeper}: ${answer}`);
  } catch (error) {
    print(`${keeper}: ${error.message}${error.code ? ` [${error.code}]` : ""}`);
  }
}

// The orders of one line come at the same moment. The next line waits for all of them.
for (const line of readFileSync(process.argv[2], "utf8").split("\n")) {
  if (line.trim() !== "") await Promise.all(line.split(",").map(order));
}
print("the day is over");
