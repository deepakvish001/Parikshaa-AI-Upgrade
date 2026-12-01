#!/usr/bin/env node
/**
 * A stand-in for the `docker` command, for content-kit.test.ts: the validator's default sandbox (the runner image in
 * Docker) can then be tested on a machine without Docker. It writes each call's arguments to
 * $FAKE_DOCKER_STATE/calls.log, one JSON array a line, and acts out the few commands the validator uses:
 *
 *   version, info          a daemon with runc only ($FAKE_DOCKER_DOWN=1: no daemon; $FAKE_DOCKER_RUNSC=1: runsc too)
 *   image inspect TAG      the image is there
 *   run -d … TAG           starts packages/runner/dist/main.js with the -e variables it was given (a variable given by
 *                          name only comes from this environment, as with Docker), on a free port of its own. gVisor
 *                          is not acted out: with --runtime runsc the runner starts as RUNNER_ISOLATION=unsafe-none
 *   exec -i NAME CMD…      runs CMD here, with the "container's" PORT and RUNNER_TOKEN
 *   rm -f NAME, logs NAME  stops it; no log
 *
 * Only a test's own bundle runs through it, and it runs on this machine: it is no sandbox.
 */
import { spawn } from "node:child_process";
import { appendFileSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const STATE = process.env.FAKE_DOCKER_STATE ?? tmpdir();
const RUNNER_MAIN = fileURLToPath(new URL("../../../runner/dist/main.js", import.meta.url));
const args = process.argv.slice(2);
appendFileSync(join(STATE, "calls.log"), `${JSON.stringify(args)}\n`);

const stateOf = (name) => join(STATE, `${name}.json`);
const freePort = () =>
  new Promise((ok, fail) => {
    const s = createServer();
    s.once("error", fail);
    s.listen(0, "127.0.0.1", () => {
      const { port } = s.address();
      s.close(() => ok(port));
    });
  });

const [command, ...rest] = args;
if (command === "version" || command === "info") {
  if (process.env.FAKE_DOCKER_DOWN === "1") {
    process.stderr.write("Cannot connect to the Docker daemon at unix:///var/run/docker.sock. Is the docker daemon running?\n");
    process.exit(1);
  }
  const runtimes = process.env.FAKE_DOCKER_RUNSC === "1" ? '{"io.containerd.runc.v2":{},"runc":{},"runsc":{"path":"/usr/local/bin/runsc"}}' : '{"io.containerd.runc.v2":{},"runc":{}}';
  process.stdout.write(command === "version" ? "29.0.0\n" : `${runtimes}\n`);
} else if (command === "image" && rest[0] === "inspect") {
  process.stdout.write("[]\n");
} else if (command === "run") {
  const env = {};
  let name = "";
  for (let i = 0; i < rest.length; i++) {
    if (rest[i] === "-e") {
      const v = rest[++i];
      const at = v.indexOf("=");
      if (at < 0) env[v] = process.env[v] ?? "";
      else env[v.slice(0, at)] = v.slice(at + 1);
    } else if (rest[i] === "--name") name = rest[++i];
  }
  // No gVisor here: its check (dmesg) would refuse, so the runner starts without it.
  if (rest.includes("runsc")) env.RUNNER_ISOLATION = "unsafe-none";
  const port = await freePort();
  const workdir = mkdtempSync(join(tmpdir(), "fake-docker-"));
  const child = spawn(process.execPath, [RUNNER_MAIN], { env: { PATH: process.env.PATH, ...env, PORT: String(port), RUNNER_WORKDIR: workdir }, stdio: "ignore", detached: true });
  child.unref();
  writeFileSync(stateOf(name), JSON.stringify({ pid: child.pid, port, token: env.RUNNER_TOKEN, workdir }));
  process.stdout.write(`${name}-id\n`);
} else if (command === "exec") {
  const at = rest[0] === "-i" ? 1 : 0;
  const state = JSON.parse(readFileSync(stateOf(rest[at]), "utf8"));
  const [cmd, ...cmdArgs] = rest.slice(at + 1);
  const child = spawn(cmd === "node" ? process.execPath : cmd, cmdArgs, { env: { ...process.env, PORT: String(state.port), RUNNER_TOKEN: state.token }, stdio: "inherit" });
  child.on("exit", (code) => process.exit(code ?? 1));
} else if (command === "rm") {
  const name = rest[rest.length - 1];
  if (existsSync(stateOf(name))) {
    const state = JSON.parse(readFileSync(stateOf(name), "utf8"));
    try {
      process.kill(state.pid);
    } catch {
      /* already gone */
    }
    rmSync(state.workdir, { recursive: true, force: true });
    rmSync(stateOf(name));
  }
} else if (command !== "logs") {
  process.stderr.write(`fake docker: ${command} is not acted out\n`);
  process.exit(1);
}
