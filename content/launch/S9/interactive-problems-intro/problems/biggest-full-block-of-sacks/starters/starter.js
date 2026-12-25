const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const ROWS = data[0];
const COLS = data[1];
const LEN = [0, ...data.slice(2)];
let asked = 0;

// 1 if there is a sack in row r, column c, else 0.
function ask(r, c) {
  if (++asked > ROWS + COLS || r < 1 || r > ROWS || c < 1 || c > COLS) {
    console.log("Too many questions");
    process.exit(0);
  }
  return c <= LEN[r] ? 1 : 0;
}

// Return [largest size, smallest number of rows giving it], or [0, 0].
function biggestBlock(R, C) {
  // TODO: your code here
  return [0, 0];
}

// call biggestBlock(ROWS, COLS) and print
