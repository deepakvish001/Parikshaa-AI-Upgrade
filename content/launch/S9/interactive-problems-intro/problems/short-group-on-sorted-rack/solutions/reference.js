const [N, K, J, S] = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let LIMIT = 0;
while (2 ** LIMIT < Math.ceil(N / K)) LIMIT++;
LIMIT = 2 * LIMIT + 1;
let asked = 0;

// The code of the carton in slot i (1 <= i <= N). Every call is counted.
function ask(i) {
  if (++asked > LIMIT || i < 1 || i > N) {
    console.log("Too many questions");
    process.exit(0);
  }
  const t = i - 1;
  const part = N % K;
  let block;
  if (t < J * K) block = Math.floor(t / K);
  else if (t < J * K + part) block = J;
  else block = J + 1 + Math.floor((t - J * K - part) / K);
  return 3 * block + 1 + ((block * S) % 3);
}

// Return [code, firstSlot] of the code with fewer than k cartons.
function shortRun(n, k) {
  let lo = 0;
  let hi = Math.ceil(n / k) - 1;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (ask(mid * k + 1) !== ask(mid * k + k)) hi = mid;
    else lo = mid + 1;
  }
  return [ask(lo * k + 1), lo * k + 1];
}

console.log(shortRun(N, K).join(" "));
