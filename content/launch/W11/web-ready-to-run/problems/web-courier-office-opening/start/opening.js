import { spawn } from "node:child_process";
import { once } from "node:events";
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { request } from "node:http";
import { connect, createServer } from "node:net";
import { setTimeout as wait } from "node:timers/promises";
import { days } from "./days.js";

// Plays one day: it starts server.js as a program of its own, does the day's steps, waits for the server's end,
// and says how it went (also in report.json).    node opening.js monday
const { settings, steps } = days[process.argv[2] ?? "monday"];
const host = "127.0.0.1";
const DIARY = "store-diary.txt";
rmSync(DIARY, { force: true });
const setStore = (state) => writeFileSync("store-state.txt", state);
const diary = () => (existsSync(DIARY) ? readFileSync(DIARY, "utf8").split("\n") : []);
const until = async (isSo, ms) => {
  for (const end = Date.now() + ms; !isSo() && Date.now() < end; ) await wait(10);
};

const free = createServer().listen(0, host);
await once(free, "listening");
const { port } = free.address();
free.close();

setStore(steps[0] === "store away" ? "away" : "there");
const began = Date.now();
const { PATH, HOME } = process.env;
const server = spawn(process.execPath, ["server.js"], { env: { PATH, HOME, PORT: String(port), ...settings } });
const written = { stdout: "", stderr: "" };
for (const from of ["stdout", "stderr"]) server[from].setEncoding("utf8").on("data", (text) => (written[from] += text));
let exit = "still running";
const ended = once(server, "close").then(([code, signal]) => (exit = code ?? signal));

const isOpen = () =>
  new Promise((resolve) => {
    const caller = connect(port, host);
    caller.once("error", () => resolve(false));
    caller.once("connect", () => {
      resolve(true);
      caller.destroy();
    });
  });
function ask(line) {
  const [method, path] = line.split(" ");
  return new Promise((resolve) => {
    const cut = () => resolve({ ask: line, status: "cut off" });
    const asked = request({ host, port, method, path, agent: false }, (answer) => {
      let body = "";
      answer.setEncoding("utf8").on("data", (piece) => (body += piece));
      answer.on("error", cut).on("end", () => resolve({ ask: line, status: answer.statusCode, body: read(body) }));
    });
    asked.on("error", cut).end();
  });
}
function read(text) {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

let listens = false;
for (const end = Date.now() + 4000; !listens && exit === "still running" && Date.now() < end; await wait(20)) listens = await isOpen();

const answers = [];
const underWay = [];
for (const step of listens ? steps : []) {
  if (step === "SIGTERM") server.kill("SIGTERM");
  else if (step.startsWith("store ")) {
    setStore(step.slice(6));
    if (step === "store there") await until(() => diary().includes("connected"), 1000);
  } else if (step.startsWith("begin ")) {
    const before = diary().length;
    underWay.push(ask(step.slice(6)));
    answers.push(underWay.at(-1));
    await until(() => diary().length > before, 1000);
  } else answers.push(await ask(step));
}

// Somebody comes late, while the last requests are still under way.
let lateCaller = "nobody came";
if (underWay.length > 0) {
  lateCaller = "let in";
  let done = false;
  Promise.all(underWay).then(() => (done = true));
  while (!done && lateCaller === "let in") {
    if (!(await isOpen())) lateCaller = "turned away";
    await wait(10);
  }
}
await Promise.race([ended, wait(3000, null, { ref: false })]);
if (exit === "still running") server.kill("SIGKILL");

const isNow = (time) => {
  const at = new Date(time);
  return !Number.isNaN(at.getTime()) && at.toISOString() === time && at >= began - 1000 && at <= Date.now() + 1000;
};
const lines = written.stdout.split("\n").filter((line) => line.trim() !== "");
const log = lines.map(read);
const isRight = (line) => typeof line?.level === "string" && typeof line.message === "string" && isNow(line.time);
const report = {
  listened: listens,
  answers: await Promise.all(answers),
  lateCaller,
  store: diary().includes("closed") ? "closed" : diary().includes("opened") ? "left open" : "never opened",
  exit,
  requests: log.filter((line) => line?.message === "request"),
  fatal: log.filter((line) => line?.level === "fatal"),
  notRight: lines.filter((line, i) => !isRight(log[i])),
  written: written.stdout + written.stderr,
};
writeFileSync("report.json", JSON.stringify(report, null, 2));

if (!listens) console.log("nobody listened on the port");
for (const { ask, status, body } of report.answers) console.log(`${ask}: ${status} ${body === undefined ? "" : JSON.stringify(body)}`);
console.log(`late caller: ${lateCaller}\nstore: ${report.store}\nexit code: ${exit}`);
console.log(`\nWhat the server wrote:\n${report.written}`);
