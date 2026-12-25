const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function planRound(n, d) {
  if (d < n - 1 || d > (n * (n - 1)) / 2) return [];
  let extra = d - (n - 1);
  const order = [1];
  let low = 2;
  let high = n;
  let atLeft = true;
  while (low <= high) {
    const size = high - low + 1;
    if (extra >= size - 1) {
      extra -= size - 1;
      if (atLeft) order.push(high--);
      else order.push(low++);
      atLeft = !atLeft;
      continue;
    }
    const straight = size - extra - 1;
    if (atLeft) {
      for (let x = low; x < low + straight; x++) order.push(x);
      for (let x = high; x >= low + straight; x--) order.push(x);
    } else {
      for (let x = high; x > high - straight; x--) order.push(x);
      for (let x = low; x <= high - straight; x++) order.push(x);
    }
    break;
  }
  return order;
}

const order = planRound(data[0], data[1]);
console.log(order.length === 0 ? "-1" : order.join(" "));
