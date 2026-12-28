function toNumber(address) {
  let n = 0;
  for (const part of address.split(".")) n = n * 256 + Number(part);
  return n;
}

function toText(n) {
  const parts = [];
  for (let i = 0; i < 4; i++) {
    parts.unshift(n % 256);
    n = Math.floor(n / 256);
  }
  return parts.join(".");
}

function floorBlock(block, addresses) {
  const [address, p] = block.split("/");
  const mask = (-1 << (32 - Number(p))) >>> 0;
  const size = 2 ** 32 - mask;
  const n = toNumber(address);
  const first = n - (n % size);
  const last = first + size - 1;
  const inside = addresses.map((a) => {
    const x = toNumber(a);
    return x >= first && x <= last;
  });
  return { first: toText(first), last: toText(last), size, inside };
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const t = Number(lines[0]);
const out = [];
for (let i = 0; i < t; i++) {
  const got = floorBlock(lines[1 + 3 * i], lines[3 + 3 * i].split(" "));
  out.push(got.first + " " + got.last + " " + got.size);
  out.push(got.inside.map((x) => (x ? "yes" : "no")).join(" "));
}
console.log(out.join("\n"));
