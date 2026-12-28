function writeReply(method, status, reason, headers, body) {
    const lines = [`HTTP/1.1 ${status} ${reason}`];
    for (const [name, value] of headers) lines.push(`${name}: ${value}`);
    const bare = status === 204 || status === 304;
    if (!bare) lines.push(`Content-Length: ${body.split("").reduce((sum, c) => sum + (c < "\u0080" ? 1 : c < "\u0800" ? 2 : 3), 0)}`);
    const head = lines.join("\r\n") + "\r\n\r\n";
    return bare || method === "HEAD" ? head : head + body;
}

function main() {
    const rows = require("fs").readFileSync(0, "utf8").split("\n");
    const out = [];
    let at = 1;
    for (let left = Number(rows[0]); left > 0; left--) {
        const [method, status, ...words] = rows[at++].split(" ");
        const headers = [];
        for (let h = Number(rows[at++]); h > 0; h--) {
            const row = rows[at++];
            const cut = row.indexOf(": ");
            headers.push([row.slice(0, cut), row.slice(cut + 2)]);
        }
        const body = JSON.parse(rows[at++]);
        out.push(JSON.stringify(writeReply(method, Number(status), words.join(" "), headers, body)));
    }
    console.log(out.join("\n"));
}

main();
