import { spawnSync } from "node:child_process";
import { nodeFits } from "./office.js";

// Reception takes the package by its name, as any other program would.
const NAME = "@sarayu/mess-bill";
const [what, word] = process.argv.slice(2);

async function isOpen(path) {
  await import(NAME);
  try {
    await import(`${NAME}/${path}`);
    return true;
  } catch (error) {
    if (["ERR_PACKAGE_PATH_NOT_EXPORTED", "ERR_MODULE_NOT_FOUND"].includes(error.code)) return false;
    throw error;
  }
}

function runScript(script) {
  // The same as typing: node --run <script>
  const done = spawnSync(process.execPath, ["--run", script], { encoding: "utf8" });
  if (done.status !== 0) throw new Error(`the script ${script} did not work: ${done.stderr}`);
  return done.stdout.trim();
}

try {
  if (what === "bill") {
    const { monthBill } = await import(NAME);
    console.log(`${word} days: ₹${monthBill(Number(word))}`);
  } else if (what === "rates") {
    const { rates } = await import(`${NAME}/rates`);
    for (const [meal, rupees] of Object.entries(rates)) console.log(`${meal}: ₹${rupees}`);
  } else if (what === "open") {
    console.log(`${word}: ${(await isOpen(word)) ? "open" : "closed"}`);
  } else if (what === "run") {
    console.log(runScript(word));
  } else if (what === "node") {
    console.log(`Node ${word}: ${nodeFits(word) ? "yes" : "no"}`);
  } else {
    console.log("Reception: bill <days>, rates, open <path>, run <script> or node <version>");
  }
} catch (error) {
  console.error(`Reception cannot do it: ${error.message}`);
  process.exitCode = 1;
}
