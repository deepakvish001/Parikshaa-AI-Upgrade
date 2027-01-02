/** Next.js, started in a project's folder: `run.cjs build` or `run.cjs start`. What a fresh start begins from is the stage's to put back (src/server/stage.ts). */
const { resolve } = require("node:path");

const [what] = process.argv.slice(2);
const bin = resolve("node_modules/next/dist/bin/next");
process.argv = [process.argv[0], bin, what, ...(what === "start" ? ["-H", "127.0.0.1", "-p", process.env.PORT] : [])];
require(bin);
