const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// worker i has type kind[i] ('P' or 'S') and starts at (r[i], c[i]). Return the number of pairs.
function meetingPairs(kind, r, c) {
  const group = [0, 0, 0, 0, 0, 0];
  let porters = 0, sweepers = 0, total = 0;
  for (let i = 0; i < kind.length; i++) {
    let key;
    if (kind[i] === "P") {
      key = (r[i] + c[i]) % 2;
      total += group[key] + sweepers;
      porters++;
    } else {
      key = 2 + 2 * (r[i] % 2) + (c[i] % 2);
      total += group[key] + porters;
      sweepers++;
    }
    group[key]++;
  }
  return total;
}

const k = Number(data[2]);
const kind = [], r = [], c = [];
for (let i = 0; i < k; i++) {
  kind.push(data[3 + 3 * i]);
  r.push(Number(data[4 + 3 * i]));
  c.push(Number(data[5 + 3 * i]));
}
console.log(meetingPairs(kind, r, c));
