import { readFileSync } from "node:fs";
import { join } from "node:path";

const read = (name) => JSON.parse(readFileSync(join(import.meta.dirname, name), "utf8"));

const kit = read("package.json");
const lock = read("package-lock.json");
const published = read("published.json");

const parts = (version) => version.split(".").map(Number);

// Below 0: a is older. Above 0: a is newer.
function compare(a, b) {
  const [x, y] = [parts(a), parts(b)];
  return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
}

function allows(range, version) {
  const sign = range[0];
  if (sign !== "^" && sign !== "~") return version === range;

  const from = range.slice(1);
  const [major, minor] = parts(from);
  const [a, b] = parts(version);
  const minorStays = sign === "~" || major === 0;
  return compare(version, from) >= 0 && a === major && (b === minor || !minorStays);
}

const wanted = { ...kit.dependencies };
if (!process.argv.includes("--omit=dev")) Object.assign(wanted, kit.devDependencies);

for (const [name, range] of Object.entries(wanted)) {
  const locked = lock.packages[`node_modules/${name}`].version;
  const newest = published[name].filter((version) => allows(range, version)).sort(compare).at(-1);
  console.log(`${name} ${range}: npm ci ${locked}, npm update ${newest}`);
}
