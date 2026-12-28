function followAll(table, requests) {
    // TODO: your code here
    return requests.map(() => null);
}

function main() {
    const rows = require("fs").readFileSync(0, "utf8").split("\n");
    const [m, q] = rows[0].split(" ").map(Number);
    const table = rows.slice(1, m + 1).map((row) => {
        const [address, status, location] = row.split(" ");
        return [address, Number(status), location === "-" ? null : location];
    });
    const requests = rows.slice(m + 1, m + 1 + q).map((row) => {
        const [method, address, body, pass] = row.split(" ");
        return [method, address, body === "yes", pass === "yes"];
    });
    const word = (x) => (x ? "yes" : "no");
    const lines = followAll(table, requests).map((r) => (r === null ? "too many" : `${r[0]} ${r[1]} ${r[2]} ${word(r[3])} ${word(r[4])}`));
    console.log(lines.join("\n"));
}

main();
