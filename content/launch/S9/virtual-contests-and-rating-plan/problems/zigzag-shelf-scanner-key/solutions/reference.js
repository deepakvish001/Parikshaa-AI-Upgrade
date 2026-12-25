const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// x[i] is the code of parcel i (0-based). Return [number of keys, smallest key].
function goodKeys(n, x) {
  let fixedBits = 0, key = 0, used = 0;
  for (let i = 0; i + 1 < n; i++) {
    const differ = x[i] ^ x[i + 1];
    if (differ === 0) return [0, -1];
    const bit = 31 - Math.clz32(differ);
    const want = ((x[i] >> bit) & 1) ^ (i & 1);
    if ((fixedBits >> bit) & 1) {
      if (((key >> bit) & 1) !== want) return [0, -1];
    } else {
      used++;
    }
    fixedBits |= 1 << bit;
    key |= want << bit;
  }
  return [2 ** (30 - used), key];
}

function main() {
  console.log(goodKeys(data[0], data.slice(1)).join(" "));
}
main();
