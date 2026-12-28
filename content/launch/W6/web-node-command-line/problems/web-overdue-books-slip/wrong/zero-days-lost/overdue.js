import { parseArgs } from "node:util";
import { loans } from "./books.js";

const USAGE = `Usage: node overdue.js [options]

  -v, --village <name>  only the members of this village
  -d, --days <number>   only books late by this many days or more (1 if not given)
  -c, --count           only how many books there are
  -h, --help            show this help`;

const options = {
  village: { type: "string", short: "v" },
  days: { type: "string", short: "d", default: "1" },
  count: { type: "boolean", short: "c" },
  help: { type: "boolean", short: "h" },
};

function fail(message) {
  console.error(`overdue: ${message}`);
  process.exit(2);
}

let values;
try {
  ({ values } = parseArgs({ options }));
} catch (error) {
  // Some of these messages go on with advice: the first line is enough.
  fail(error.message.split("\n")[0]);
}

if (values.help) {
  console.log(USAGE);
  process.exit(0);
}

// What the user types is always text, so "seven" and "" get this far.
if (!/^\d+$/.test(values.days)) fail(`--days needs a whole number, not "${values.days}"`);
const days = Number(values.days) || 1;

const found = loans.filter(
  (loan) =>
    loan.daysLate >= days && (values.village === undefined || loan.village === values.village),
);

if (values.count) {
  console.log(found.length);
} else {
  for (const loan of found) {
    console.log(`${loan.title} | ${loan.member} | ${loan.village} | ${loan.daysLate}`);
  }
}
