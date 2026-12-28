// node ci.js push main                 what ci.yml does when somebody pushes to main
// node ci.js pull_request main         when somebody asks to bring a change into main
// node ci.js push main "npm test"      the same, on a day when npm test is red
import { readFileSync } from "node:fs";
import { COLOURS, npm, play, told, WorkflowError } from "./workflow.js";

const { scripts, engines } = JSON.parse(readFileSync("package.json", "utf8"));
const COMMANDS = ["npm ci", "npm run types", "npm test", "npm run build"];
const [event = "push", branch = "main", red] = process.argv.slice(2);

const ends = new Map();
const nodes = new Set();
/** The version of Node as its first number, when it has one. */
const major = (version) => (version === null ? "whatever the machine has" : (/^v?(\d+)(?:\.|$)/.exec(version)?.[1] ?? (version === "lts/jod" ? "22" : version)));

const office = {
  node: engines.node,
  command(words, machine) {
    const { does, why } = npm(words, machine, scripts);
    if (does === null) return { why };
    nodes.add(major(machine.node));
    machine.step.commands = [...(machine.step.commands ?? []), does];
    const said = why ?? (does === red ? "red today" : null);
    if (ends.get(does) !== "red") ends.set(does, said === null ? "green" : "red");
    return { why: said };
  },
};

try {
  const run = play(readFileSync("ci.yml", "utf8"), { name: event, branch }, office);
  console.log(`${event} to ${branch}`);
  for (const line of told(run)) console.log(line);
  console.log("");
  if (run.starts) {
    for (const command of COMMANDS) console.log(`${command}: ${ends.get(command) ?? "did not run"}`);
    if (ends.has("npm install")) console.log("note: npm install may take newer packages than package-lock.json says");
    console.log(`Node: ${[...nodes].join(", ") || "nothing ran on it"}`);
    const first = run.jobs.flatMap((j) => j.steps).find((s) => s.result === "failure");
    // A step is one line in GitHub's list: whatever else it holds is behind the same red cross.
    if (first !== undefined) {
      const text = first.does.replaceAll("npm run test", "npm test");
      console.log(`in the red step: ${COMMANDS.filter((c) => first.commands?.includes(c) || text.includes(c)).join(", ") || text.split("\n")[0]}`);
    }
    console.log(`the whole run: ${COLOURS[run.result]}`);
  }
} catch (error) {
  console.error(error instanceof WorkflowError ? `ci.yml cannot be read. ${error.message}` : `This reader cannot go on: ${error.message}`);
  process.exit(1);
}
