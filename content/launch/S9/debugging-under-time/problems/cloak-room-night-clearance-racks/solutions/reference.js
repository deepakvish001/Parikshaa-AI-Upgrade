const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// ops is an array of [type, r]. Return the answers of types 4 and 5 in order.
function cloakRoom(m, q, ops) {
  const own = new Int32Array(m + 1);
  const stamp = new Int32Array(m + 1);
  let checks = 0;
  let groups = 0;
  let singles = 0;
  const answers = [];
  for (const [kind, r] of ops) {
    if (kind === 1) {
      if (stamp[r] !== checks) {
        stamp[r] = checks;
        own[r] = 0;
      }
      own[r]++;
      singles++;
    } else if (kind === 2) {
      groups++;
    } else if (kind === 3) {
      checks++;
      groups = 0;
      singles = 0;
    } else if (kind === 4) {
      answers.push((stamp[r] === checks ? own[r] : 0) + groups);
    } else {
      answers.push(singles + groups * m);
    }
  }
  return answers;
}

const m = data[0];
const q = data[1];
const ops = [];
let at = 2;
for (let i = 0; i < q; i++) {
  const kind = data[at++];
  ops.push([kind, kind === 1 || kind === 4 ? data[at++] : 0]);
}
console.log(cloakRoom(m, q, ops).join("\n"));
