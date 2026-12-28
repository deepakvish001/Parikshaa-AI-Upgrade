/**
 * Next.js, started in a project's folder: `run.cjs build`, `run.cjs start` or `run.cjs start fresh`. What the build made is kept in `.built`,
 * and a fresh start puts it back first: one process, where a `cp` and a second Node would each cost a start under gVisor.
 */
const { cpSync, readdirSync, rmSync } = require("node:fs");
const { join, resolve } = require("node:path");

const [what, how] = process.argv.slice(2);
/** What a build or a run left; the compiler's cache stays, what the site itself cached does not. */
const clear = () => {
  for (const name of readdirSync(".next")) if (name !== "cache") rmSync(join(".next", name), { recursive: true, force: true });
  rmSync(join(".next", "cache", "fetch-cache"), { recursive: true, force: true });
};
if (what === "build") {
  process.on("exit", (code) => {
    if (code !== 0) return;
    for (const name of readdirSync(".next")) if (name !== "cache") cpSync(join(".next", name), join(".built", name), { recursive: true });
  });
} else if (how === "fresh") {
  clear();
  cpSync(".built", ".next", { recursive: true });
}
const bin = resolve("node_modules/next/dist/bin/next");
process.argv = [process.argv[0], bin, what, ...(what === "start" ? ["-H", "127.0.0.1", "-p", process.env.PORT] : [])];
require(bin);
