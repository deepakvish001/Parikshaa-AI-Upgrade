const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Command i is type[i] k[i]. Return the number of good stretches.
function homeStretches(n, x, type, k) {
  const seen = new Map([[0, 1]]);
  let flip = 0, shift = 0, total = 0;
  for (let i = 0; i < type.length; i++) {
    if (type[i] === 1) {
      shift = (shift + k[i]) % n;
    } else {
      flip = 1 - flip;
      shift = (k[i] - shift + n) % n;
    }
    const key = shift * 2 + flip;
    const need = (((2 * x - shift) % n) + n) % n;
    total += seen.get(key) || 0;
    total += seen.get(need * 2 + 1 - flip) || 0;
    seen.set(key, (seen.get(key) || 0) + 1);
  }
  return total;
}

const n = data[0], x = data[1], q = data[2];
const type = [], k = [];
for (let i = 0; i < q; i++) {
  type.push(data[3 + 2 * i]);
  k.push(data[4 + 2 * i]);
}
console.log(String(homeStretches(n, x, type, k)));
