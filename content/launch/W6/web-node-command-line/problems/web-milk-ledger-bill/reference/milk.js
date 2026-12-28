import { readFileSync, writeFileSync } from "node:fs";

const PAISE_PER_LITRE = 6050;

function fail(messages, code) {
  for (const message of messages) console.error(message);
  process.exit(code);
}

const args = process.argv.slice(2);
const outAt = args.indexOf("--out");
const out = outAt === -1 ? null : args.splice(outAt, 2)[1];
const [file] = args;
if (file === undefined || out === undefined) fail(["usage: node milk.js <ledger or -> [--out <file>]"], 2);

let text;
try {
  // 0 is standard input's own number.
  text = readFileSync(file === "-" ? 0 : file, "utf8");
} catch {
  fail([`cannot read ${file}`], 1);
}

const wrong = [];
let days = 0;
let millilitres = 0;
for (const [i, line] of text.split("\n").entries()) {
  if (line.trim() === "") continue;
  const found = /^(\d{4}-\d{2}-\d{2}) (\d+(?:\.\d+)?)$/.exec(line.trim());
  if (found === null) {
    wrong.push(`line ${i + 1}: ${line.trim()}`);
    continue;
  }
  days += 1;
  millilitres += Math.round(Number(found[2]) * 1000);
}
if (wrong.length > 0) fail(wrong, 2);

const paise = Math.round((millilitres * PAISE_PER_LITRE) / 1000);
const bill = { days, litres: millilitres / 1000, rupees: paise / 100 };
if (out !== null) writeFileSync(out, `${JSON.stringify(bill, null, 2)}\n`);
console.log(`Days: ${bill.days}`);
console.log(`Litres: ${bill.litres}`);
console.log(`To pay: ₹${bill.rupees.toFixed(2)}`);
