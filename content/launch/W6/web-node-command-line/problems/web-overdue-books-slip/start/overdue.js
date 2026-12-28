import { loans } from "./books.js";

const USAGE = `Usage: node overdue.js [options]

  -v, --village <name>  only the members of this village
  -d, --days <number>   only books late by this many days or more (1 if not given)
  -c, --count           only how many books there are
  -h, --help            show this help`;

const found = loans.filter((loan) => loan.daysLate >= 1);
for (const loan of found) {
  console.log(`${loan.title} | ${loan.member} | ${loan.village} | ${loan.daysLate}`);
}
