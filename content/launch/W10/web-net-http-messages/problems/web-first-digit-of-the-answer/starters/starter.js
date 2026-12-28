function readLog(known, log) {
  // TODO: your code here
  return [log, [0, 0, 0, 0, 0]];
}

const rows = require("fs").readFileSync(0, "utf8").split("\n");
const numbers = (row) => (row.trim() === "" ? [] : row.trim().split(" ").map(Number));
const [acts, counts] = readLog(numbers(rows[1]), numbers(rows[3]));
console.log(acts.join("\n") + "\n" + counts.join(" "));
