import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { start } from "../server.js";
import { CASES } from "./all.js";
import { runAll } from "./run.js";

// By hand: runs every case on a real server (MONGO_REAL_URL) and on ours, and writes both down for reading. The real answers
// are kept, and asked again only for cases that are new, or for all with "again".
const [out, again] = process.argv.slice(2) as [string, string?];
const kept = again !== "again" && existsSync(`${out}/real.json`) ? JSON.parse(readFileSync(`${out}/real.json`, "utf8")) : {};
const missing = CASES.filter((c) => !(c.name in kept));
const s = await start();
const [fresh, ours] = await Promise.all([missing.length ? runAll(process.env["MONGO_REAL_URL"]!, missing) : {}, runAll(s.url, CASES)]);
await s.close();
const real = Object.fromEntries(CASES.map((c) => [c.name, kept[c.name] ?? (fresh as Record<string, unknown>)[c.name]]));
writeFileSync(`${out}/real.json`, JSON.stringify(real));
writeFileSync(`${out}/ours.json`, JSON.stringify(ours));
const names = Object.keys(real);
const same = (n: string): boolean => JSON.stringify(real[n]) === JSON.stringify(ours[n]);
const lacks = (n: string): boolean => JSON.stringify(ours[n]).includes("Parikshaa's practice database does not have");
console.log({ all: names.length, same: names.filter(same).length, lacks: names.filter((n) => !same(n) && lacks(n)).length, differ: names.filter((n) => !same(n) && !lacks(n)).length });
