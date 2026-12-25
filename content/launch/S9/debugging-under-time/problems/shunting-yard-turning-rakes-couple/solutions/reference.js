const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// at[i] is the track of wagon i + 1; cmds is an array of [type, a, b]. Return the answers of type 3.
function runYard(n, k, at, q, cmds) {
  const one = new Int32Array(n + 1);
  const two = new Int32Array(n + 1);
  const front = new Int32Array(k + 1);
  const back = new Int32Array(k + 1);
  const link = (x, y) => {
    if (one[x]) two[x] = y;
    else one[x] = y;
  };
  for (let wagon = 1; wagon <= n; wagon++) {
    const t = at[wagon - 1];
    if (front[t]) {
      link(back[t], wagon);
      link(wagon, back[t]);
    } else {
      front[t] = wagon;
    }
    back[t] = wagon;
  }
  const answers = [];
  for (const [kind, a, b] of cmds) {
    if (kind === 1) {
      if (!front[a]) continue;
      if (front[b]) {
        link(back[b], front[a]);
        link(front[a], back[b]);
      } else {
        front[b] = front[a];
      }
      back[b] = back[a];
      front[a] = 0;
      back[a] = 0;
    } else if (kind === 2) {
      const old = front[a];
      front[a] = back[a];
      back[a] = old;
    } else {
      const x = front[a];
      answers.push(x);
      if (!x) continue;
      const y = one[x] || two[x];
      if (y) {
        if (one[y] === x) one[y] = 0;
        else two[y] = 0;
      } else {
        back[a] = 0;
      }
      front[a] = y;
    }
  }
  return answers;
}

const [n, k, q] = data;
const at = data.slice(3, 3 + n);
const cmds = [];
let p = 3 + n;
for (let i = 0; i < q; i++) {
  const kind = data[p++];
  const a = data[p++];
  cmds.push([kind, a, kind === 1 ? data[p++] : 0]);
}
console.log(runYard(n, k, at, q, cmds).join("\n"));
