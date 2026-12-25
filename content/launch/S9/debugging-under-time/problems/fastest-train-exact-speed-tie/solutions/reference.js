const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// dist and secs are arrays of BigInt. Return [run number from 1, how many runs share its speed].
function fastestTrain(n, dist, secs) {
  let best = 0;
  let same = 0;
  for (let i = 0; i < n; i++) {
    const left = dist[i] * secs[best];
    const right = dist[best] * secs[i];
    if (left > right) {
      best = i;
      same = 1;
    } else if (left === right) {
      same++;
    }
  }
  return [best + 1, same];
}

const n = Number(data[0]);
const dist = [];
const secs = [];
for (let i = 0; i < n; i++) {
  dist.push(BigInt(data[1 + 2 * i]));
  secs.push(BigInt(data[2 + 2 * i]));
}
console.log(fastestTrain(n, dist, secs).join(" "));
