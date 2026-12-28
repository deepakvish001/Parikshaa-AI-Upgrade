class ReplyReader {
    constructor(methods) {
        this.methods = methods;
        this.turn = 0;
        this.text = "";
    }

    feed(text) {
        this.text += text;
        const done = [];
        while (this.text !== "") {
            const got = this.tryOne();
            if (got === null) break;
            if (got.status >= 200) this.turn++;
            done.push({ status: got.status, body: got.body });
            this.text = this.text.slice(got.end);
        }
        return done;
    }

    tryOne() {
        const text = this.text;
        const head = text.indexOf("\r\n\r\n");
        if (head < 0) return null;
        const rows = text.slice(0, head).split("\r\n");
        const status = Number(rows[0].split(" ")[1]);
        const fields = new Map();
        for (const row of rows.slice(1)) fields.set(row.slice(0, row.indexOf(":")).toLowerCase(), row.slice(row.indexOf(":") + 1).trim());
        let at = head + 4;
        if (status < 200 || status === 204 || status === 304 || this.methods[this.turn] === "HEAD") return { status, body: "", end: at };
        if ((fields.get("transfer-encoding") ?? "").toLowerCase() !== "chunked") {
            const end = at + Number(fields.get("content-length"));
            return end > text.length ? null : { status, body: text.slice(at, end), end };
        }
        let body = "";
        while (true) {
            const end = text.indexOf("\r\n", at);
            if (end < 0) return null;
            const size = parseInt(text.slice(at, end), 16);
            at = end + 2;
            if (size === 0) break;
            if (at + size + 2 > text.length) return null;
            body += text.slice(at, at + size);
            at += size + 2;
        }
        while (true) {
            const end = text.indexOf("\r\n", at);
            if (end < 0) return null;
            const empty = end === at;
            at = end + 2;
            if (empty) return { status, body, end: at };
        }
    }
}

function main() {
    const rows = require("fs").readFileSync(0, "utf8").split("\n");
    const p = Number(rows[0].split(" ")[1]);
    const reader = new ReplyReader(rows[1].split(" "));
    const out = [];
    for (let i = 1; i <= p; i++) {
        for (const answer of reader.feed(JSON.parse(rows[i + 1]))) out.push(`${i} ${answer.status} ${JSON.stringify(answer.body)}`);
    }
    out.push(`answers ${out.length}`);
    console.log(out.join("\n"));
}

main();
