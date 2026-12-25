const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const N = data[0];
const SENDER = [0, ...data.slice(1)];
let asked = 0;

// 1 if parcels i and j have the same sender, else 0.
function ask(i, j) {
  if (++asked > 2 * (N - 1) || i === j || i < 1 || j < 1 || i > N || j > N) {
    console.log("Too many questions");
    process.exit(0);
  }
  return SENDER[i] === SENDER[j] ? 1 : 0;
}

// Return [smallest parcel of the sender with more than n / 2 parcels, its count], or [0, 0].
function bigSender(n) {
  let cand = 1;
  let balance = 1;
  for (let i = 2; i <= n; i++) {
    if (balance === 0) {
      cand = i;
      balance = 1;
    } else if (ask(cand, i)) {
      balance++;
    } else {
      balance--;
    }
  }
  let total = 1;
  let first = cand;
  for (let i = 1; i <= n; i++) {
    if (i !== cand && ask(cand, i)) {
      total++;
      first = Math.min(first, i);
    }
  }
  if (2 * total > n) return [first, total];
  return [0, 0];
}

console.log(bigSender(N).join(" "));
