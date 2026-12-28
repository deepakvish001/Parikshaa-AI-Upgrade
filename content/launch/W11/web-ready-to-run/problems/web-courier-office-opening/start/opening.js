import { spawn } from "node:child_process";
import { once } from "node:events";
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { request } from "node:http";
import { connect, createServer } from "node:net";
import { setTimeout as wait } from "node:timers/promises";
import { days } from "./days.js";

// Plays one day or several, one after the other: it starts server.js as a program of its own, does the day's steps, waits
// for the server's end, and says how it went.    node opening.js monday
const host = "127.0.0.1";
const DIARY = "store-diary.txt";
const { PATH, HOME } = process.env;
const setStore = (state) => writeFileSync("store-state.txt", state);
const diary = () => (existsSync(DIARY) ? readFileSync(DIARY, "utf8").split("\n") : []);
const until = async (isSo, ms) => {
  for (const end = Date.now() + ms; !isSo() && Date.now() < end; ) await wait(5);
};
function read(text) {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

const names = process.argv.slice(2);
for (const name of names.length === 0 ? ["monday"] : names) await play(name, days[name]);
process.exit();

async function play(name, { settings, steps }) {
  rmSync(DIARY, { force: true });
  const free = createServer().listen(0, host);
  await once(free, "listening");
  const { port } = free.address();
  free.close();

  setStore(steps[0] === "store away" ? "away" : "there");
  const began = Date.now();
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

  let listens = false;
  for (const end = Date.now() + 3000; !listens && exit === "still running" && Date.now() < end; await wait(10)) listens = await isOpen();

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
  await Promise.race([ended, wait(2300, null, { ref: false })]);
  if (exit === "still running") server.kill("SIGKILL");

  const isNow = (time) => {
    const at = new Date(time);
    return !Number.isNaN(at.getTime()) && at.toISOString() === time && at >= began - 1000 && at <= Date.now() + 1000;
  };
  const lines = written.stdout.split("\n").filter((line) => line.trim() !== "");
  const log = lines.map(read);
  const isRight = (line) => typeof line?.level === "string" && typeof line.message === "string" && isNow(line.time);
  const notRight = lines.filter((line, i) => !isRight(log[i]));
  const fatal = log.filter((line) => line?.level === "fatal");
  const requests = log.filter((line) => line?.message === "request");
  const everything = written.stdout + written.stderr;
  // What nobody may read in a log: the password in STORE_URL, and the end of each phone number that was asked for.
  const password = /:([^:@/]+)@/.exec(settings.STORE_URL)?.[1];
  const phones = steps.flatMap((step) => /phone=90000%20(\d+)/.exec(step)?.[1] ?? []);
  const secrets = [password !== undefined && everything.includes(password) && "the password", phones.some((phone) => everything.includes(phone)) && "a phone number"].filter(Boolean);

  console.log(`--- ${name}`);
  console.log(`listened on the port: ${listens ? "yes" : "no"}`);
  for (const { ask, status, body } of await Promise.all(answers)) console.log(`${ask}: ${status} ${body === undefined ? "" : JSON.stringify(body)}`);
  console.log(`late caller: ${lateCaller}`);
  console.log(`store: ${diary().includes("closed") ? "closed" : diary().includes("opened") ? "left open" : "never opened"}`);
  console.log(`exit code: ${exit}`);
  console.log(`lines of level fatal: ${fatal.length}`);
  for (const { message, error, names } of fatal) console.log(`  ${message}: ${Array.isArray(names) ? names.toSorted().join(" ") : error}`);
  console.log(`lines for requests: ${requests.length}`);
  for (const { level, method, path, status } of requests) console.log(`  ${JSON.stringify([level, method, path, status])}`);
  console.log(`secrets in the log: ${secrets.join(", ") || "none"}`);
  console.log(`lines that are not right: ${notRight.length}`);
  console.error(`--- What the server wrote on ${name}\n${everything}`);
}
