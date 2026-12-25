const s = require("fs").readFileSync(0, "utf8").trim();

// Return the shortest train, or an empty string if nothing is left.
function shortestTrain(s) {
  const parts = [0];
  for (const ch of s) {
    if (ch === "a") parts[parts.length - 1] ^= 1;
    else if (ch === "c") parts[parts.length - 1] ^= 2;
    else if (parts[parts.length - 1] === 0 && parts.length > 1) parts.pop();
    else parts.push(0);
  }
  const names = ["", "a", "c", "ac"];
  return parts.map((p) => names[p]).join("b");
}

console.log(shortestTrain(s) || "-");
