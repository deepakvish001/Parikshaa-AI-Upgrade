// node ci.js push main                 what ci.yml does when somebody pushes to main
// node ci.js pull_request main         when somebody asks to bring a change into main
// node ci.js push main "npm test"      the same, on a day when npm test is red
import { readFileSync } from "node:fs";
import { COLOURS, npm, play, told, WorkflowError } from "./workflow.js";

const { scripts, engines } = JSON.parse(readFileSync("package.json", "utf8"));
const [event = "push", branch = "main", red] = process.argv.slice(2);

/** What the office has put into the CI's own store of secrets. */
const secrets = { DEPLOY_KEY: "only-the-store-knows" };
const ends = new Map();
const readers = new Set();
let database = "none";
let live = "as before";

/** Is there a MongoDB at this address? null when there is, else what the driver would say. */
function knock(address, { services, container }) {
  if (address === undefined || address === "") return "MONGO_URL is not set";
  const found = /^mongodb:\/\/(?:([^@/]*)@)?([^/:?]+)(?::(\d+))?(?:[/?].*)?$/.exec(address);
  if (found === null) return `MONGO_URL is no address of a MongoDB: ${address}`;
  const [, who = "", host, port = "27017"] = found;
  // On the machine itself a service answers at localhost, at the port that was opened for it.
  // Only a job that runs in a container knows it by its name.
  const local = host === "localhost" || host === "127.0.0.1";
  if (!local && !(container !== null && Object.hasOwn(services, host))) return `there is no machine called ${host}`;
  if (local && container !== null) return `nobody answers at ${host}:${port}`;
  const service = local ? Object.values(services).find((s) => /(?:^|[/-])mongo/.test(s.image) && s.ports["27017"] === port) : port === "27017" && /(?:^|[/-])mongo/.test(services[host].image) ? services[host] : undefined;
  if (service === undefined) return `nobody answers at ${host}:${port}`;
  const { MONGO_INITDB_ROOT_USERNAME: user, MONGO_INITDB_ROOT_PASSWORD: word } = service.env;
  if (user && who !== `${user}:${word}`) return "the database wants a name and a password";
  database = service.image.replace(/^(?:docker\.io\/)?(?:library\/)?/, "");
  return null;
}

/** Notes who could have read the key. */
function look(who, values) {
  if (Object.values(values).some((v) => String(v).includes(secrets.DEPLOY_KEY))) readers.add(who);
}

const office = {
  node: engines.node,
  secrets,
  action: (name, machine, values) => look(name, { ...machine.env, ...values }),
  command(words, machine) {
    const { does, why } = npm(words, machine, scripts);
    look(does ?? words[0], { ...machine.env, words: words.join(" ") });
    if (does === null) return { why };
    let said = why;
    if (said === null && does === "npm test") said = knock(machine.env.MONGO_URL, machine);
    if (said === null && does === "npm run deploy" && machine.env.DEPLOY_KEY !== secrets.DEPLOY_KEY) said = machine.env.DEPLOY_KEY ? "the live server does not know this DEPLOY_KEY" : "DEPLOY_KEY is not set";
    if (said === null && does === red) said = "red today";
    if (said === null && does === "npm run deploy") live = `the version from ${event === "push" ? branch : "a pull request"}`;
    if (ends.get(does) !== "red") ends.set(does, said === null ? "green" : "red");
    return { why: said };
  },
};

try {
  const run = play(readFileSync("ci.yml", "utf8"), { name: event, branch }, office);
  console.log(`${event} to ${branch}`);
  for (const line of told(run)) console.log(line);
  console.log("");
  for (const command of ["npm test", "npm run deploy"]) console.log(`${command}: ${ends.get(command) ?? "did not run"}`);
  console.log(`database: ${database}`);
  console.log(`live server: ${live}`);
  readers.delete("npm run deploy");
  console.log(`others who could read DEPLOY_KEY: ${[...readers].join(", ") || "nobody"}`);
  // GitHub puts *** in its place, but only as long as it is written letter for letter.
  console.log(`DEPLOY_KEY written to the log: ${run.jobs.some((j) => j.steps.some((s) => s.log.includes(secrets.DEPLOY_KEY))) ? "yes" : "no"}`);
  if (run.starts) console.log(`the whole run: ${COLOURS[run.result]}`);
} catch (error) {
  console.error(error instanceof WorkflowError ? `ci.yml cannot be read. ${error.message}` : `This reader cannot go on: ${error.message}`);
  process.exit(1);
}
