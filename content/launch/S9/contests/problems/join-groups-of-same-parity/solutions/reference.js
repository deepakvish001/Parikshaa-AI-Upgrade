const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function winner(a) {
  let odd = 0;
  for (const x of a) odd += x % 2;
  const even = a.length - odd;
  let left = odd % 2;
  if (even + Math.floor(odd / 2) > 0) left += 1;
  return (a.length - left) % 2 === 1 ? "Aman" : "Meher";
}

const out = [];
let at = 1;
for (let g = 0; g < data[0]; g++) {
  const n = data[at];
  out.push(winner(data.slice(at + 1, at + 1 + n)));
  at += 1 + n;
}
console.log(out.join("\n"));
