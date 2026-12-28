function answerNames(records, names) {
    // TODO: your code here
    return names.map(() => "");
}

const rows = require("fs").readFileSync(0, "utf8").split("\n");
const [r, q] = rows[0].split(" ").map(Number);
const records = rows.slice(1, 1 + r).map((row) => row.split(" "));
const names = rows.slice(1 + r, 1 + r + q);
console.log(answerNames(records, names).join("\n"));
