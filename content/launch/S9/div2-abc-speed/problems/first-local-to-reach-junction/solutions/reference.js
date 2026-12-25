const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// trains[i] = [f, p, r] of service i + 1. Return [arrival minute, service number].
function firstArrival(t, trains) {
  let best = Infinity;
  let number = 0;
  for (let i = 0; i < trains.length; i++) {
    const [f, p, r] = trains[i];
    let leave = f;
    if (t > f) leave = f + Math.floor((t - f + p - 1) / p) * p;
    if (leave + r < best) {
      best = leave + r;
      number = i + 1;
    }
  }
  return [best, number];
}

const trains = [];
for (let j = 2; j < data.length; j += 3) trains.push(data.slice(j, j + 3));
console.log(firstArrival(data[1], trains).join(" "));
