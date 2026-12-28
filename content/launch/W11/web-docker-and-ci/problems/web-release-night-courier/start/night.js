// node night.js good      plays a night of project.js: good, bad, back or busy
import { readFileSync } from "node:fs";
import { posix } from "node:path";
import { nights } from "./project.js";
import { COLOURS, playing, told, WorkflowError } from "./workflow.js";

const night = nights[process.argv[2] ?? "good"];
if (night === undefined) {
  console.error(`project.js knows no such night. It has: ${Object.keys(nights).join(", ")}`);
  process.exit(1);
}

const store = [...night.store];
const built = [];
const visits = [];
let running = night.running;
// The commit that main stands at. After a bad release it stays there: nobody takes a commit back.
let head = night.running;

/** What the four scripts in ops/ do, for one run of the workflow. */
const room = (run) => ({
  command(words, machine) {
    const [name, version = ""] = /^(?:bash|sh)$/.test(words[0]) ? words.slice(1) : words;
    const [, script] = /^\/work\/ops\/(.*)$/.exec(posix.resolve(machine.folder, name ?? ".")) ?? [];
    if (script === undefined || !(name.includes("/") || words[0] !== name)) return {};
    if (!machine.files) return { why: "there is no ops folder on this machine" };
    if (!["build.sh", "start.sh", "ready.sh", "running.sh"].includes(script)) return { why: "there is no such script in ops" };
    if (script === "build.sh") {
      if (!/^[\w][\w.-]*$/.test(version)) return { why: `"${version}" cannot be the name of an image` };
      if (night.unbuilt?.includes(run.sha)) return { why: "the code of this commit does not build" };
      built.push(version);
      if (!store.includes(version)) store.push(version);
      // The image holds the code of this commit, whatever it is called.
      if (night.sick?.includes(run.sha) && !night.sick.includes(version)) night.sick.push(version);
      return {};
    }
    visits.push(run);
    if (script === "running.sh") return { says: `${running}\n` };
    if (script === "start.sh") {
      if (version === "") return { why: "it wants a version" };
      if (!store.includes(version)) return { why: `there is no image ${version} in the store` };
      running = version;
      return {};
    }
    return night.sick?.includes(running) ? { why: `${running} answers 503 at /ready, for a whole minute` } : {};
  },
});

/** One event becomes one run of release.yml. */
function begin({ push, byHand, branch = "main" }) {
  const event = byHand === undefined ? { name: "push", branch, sha: push, before: head } : { name: "workflow_dispatch", branch, sha: head, inputs: { version: byHand } };
  if (push !== undefined && branch === "main") head = push;
  const run = { title: byHand === undefined ? `push ${push}${branch === "main" ? "" : ` to ${branch}`}` : `by hand ${byHand || "without a version"}`, sha: event.sha, word: undefined, waits: null, end: null };
  run.steps = playing(readFileSync("release.yml", "utf8"), event, room(run));
  return run;
}

/** Lets the runs of one moment go on side by side, a step each, unless one has to wait for the other. */
function together(runs) {
  const holds = new Map();
  for (let round = 0; runs.some((r) => r.end === null); round++) {
    for (const [i, run] of runs.entries()) {
      if (run.end !== null || round < i) continue;
      if (run.waits !== null) {
        const other = holds.get(run.waits.wait);
        if (other !== undefined && other !== run) {
          if (run.waits.cancel) other.word = "cancel";
          continue;
        }
        holds.set(run.waits.wait, run);
        run.waits = null;
      }
      const { done, value } = run.steps.next(run.word);
      run.word = undefined;
      if (done) run.end = value;
      else if (value.wait !== undefined) run.waits = value;
      else if (value.leave !== undefined) holds.delete(value.leave);
    }
  }
}

try {
  const all = [];
  for (const moment of night.events) {
    const runs = [moment].flat().map(begin);
    together(runs);
    for (const run of runs) {
      console.log(run.title);
      for (const line of told(run.end)) console.log(`  ${line.replaceAll("\n", "\n  ")}`);
    }
    all.push(...runs);
  }
  console.log("");
  for (const run of all) console.log(`${run.title}: ${run.end.starts ? COLOURS[run.end.result] : "did not start"}`);
  console.log(`running: ${running}, ${night.sick?.includes(running) ? "NOT ready" : "ready"}`);
  console.log(`built: ${built.join(" ") || "nothing"}`);
  const turns = visits.filter((run, i) => run !== visits[i - 1]);
  console.log(`two at once on the server: ${turns.length > new Set(turns).size ? "yes" : "no"}`);
} catch (error) {
  console.error(error instanceof WorkflowError ? `release.yml cannot be read. ${error.message}` : `This reader cannot go on: ${error.message}`);
  process.exit(1);
}
