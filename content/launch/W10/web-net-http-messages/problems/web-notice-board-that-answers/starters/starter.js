class Board {
  answer(method, path, text) {
    // TODO: your code here
    return { status: 200, header: "", body: "" };
  }
}

const rows = require("fs").readFileSync(0, "utf8").split("\n");
const board = new Board();
const out = [];
for (let i = 1; i <= Number(rows[0]); i++) {
  const [method, path, ...words] = rows[i].split(" ");
  const { status, header, body } = board.answer(method, path, words.join(" "));
  out.push([String(status), header, body].filter((part) => part !== "").join(" | "));
}
console.log(out.join("\n"));
