#!/usr/bin/env node
import { EJSON } from "bson";
import { readFileSync } from "node:fs";
import { createInterface } from "node:readline";
import { parseArgs } from "node:util";
import { start } from "./server.js";

const USAGE = `mongo-lite: a small in-memory database for the official MongoDB driver

  --port 27017      where to listen (0: any free port)
  --host 127.0.0.1  the only address it listens on
  --seed file.json  EJSON: {"collection": [documents], …}; "-" reads it from standard input
  --db test         the database the seed goes into
  --control         answers commands on standard input, one EJSON object a line ({"$db": "test", "count": "orders", …}),
                    one line each on standard output; ends when standard input does
`;

const { values: v } = parseArgs({
  options: {
    port: { type: "string", default: "27017" }, host: { type: "string", default: "127.0.0.1" }, seed: { type: "string" }, db: { type: "string", default: "test" },
    control: { type: "boolean", default: false }, help: { type: "boolean", default: false },
  },
});
if (v.help) {
  process.stdout.write(USAGE);
  process.exit(0);
}
try {
  if (v.seed === "-" && v.control) throw new Error("--seed - and --control both want standard input");
  const seed = v.seed === undefined ? undefined : readFileSync(v.seed === "-" ? 0 : v.seed, "utf8");
  const s = await start({ host: v.host, port: Number(v.port), db: v.db, seed });
  process.stdout.write(`${JSON.stringify({ ready: true, url: s.url, port: s.port })}\n`);
  for (const signal of ["SIGINT", "SIGTERM"] as const) process.on(signal, () => process.exit(0));
  if (v.control) {
    for await (const line of createInterface({ input: process.stdin })) {
      if (!line.trim()) continue;
      let answer: string;
      try {
        const { $db = "test", ...command } = JSON.parse(line) as Record<string, unknown>;
        const { $clusterTime: _c, operationTime: _o, ...out } = await s.command(String($db), command);
        answer = EJSON.stringify(out);
      } catch (e) {
        answer = JSON.stringify({ ok: 0, errmsg: `not a command: ${(e as Error).message}` });
      }
      process.stdout.write(`${answer}\n`);
    }
    process.exit(0);
  }
} catch (e) {
  process.stderr.write(`mongo-lite: ${(e as Error).message}\n`);
  process.exit(1);
}
