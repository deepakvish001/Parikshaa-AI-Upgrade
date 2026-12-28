class ReplyReader {
    constructor(methods) {
        this.methods = methods;
        this.turn = 0;
        this.wait = "status"; // status, header, letters, size, after, trailer
        this.line = "";
        this.missing = 0;
        this.parts = [];
    }

    feed(text) {
        const done = [];
        let at = 0;
        while (at < text.length) {
            if (this.missing > 0) {
                const part = text.slice(at, at + this.missing);
                this.parts.push(part);
                this.missing -= part.length;
                at += part.length;
                if (this.missing === 0 && this.wait === "letters") this.finish(done);
                continue;
            }
            const end = text.indexOf("\n", at);
            if (end < 0) {
                this.line += text.slice(at);
                break;
            }
            const line = (this.line + text.slice(at, end)).slice(0, -1);
            this.line = "";
            at = end + 1;
            this.take(line, done);
        }
        return done;
    }

    take(line, done) {
        if (this.wait === "status") {
            this.status = Number(line.split(" ")[1]);
            this.chunked = false;
            this.length = 0;
            this.wait = "header";
        } else if (this.wait === "header") {
            if (line === "") {
                this.startBody(done);
                return;
            }
            const cut = line.indexOf(":");
            const name = line.slice(0, cut).toLowerCase();
            const value = line.slice(cut + 1).trim();
            if (name === "content-length") this.length = Number(value);
            if (name === "transfer-encoding") this.chunked = value.toLowerCase() === "chunked";
        } else if (this.wait === "size") {
            this.missing = parseInt(line, 16);
            this.wait = "after";
            if (this.missing === 0) this.finish(done);
        } else if (this.wait === "after") {
            this.wait = "size";
        } else if (line === "") {
            this.finish(done);
        }
    }

    startBody(done) {
        const between = this.status < 200;
        const none = between || this.status === 204 || this.status === 304 || this.methods[this.turn] === "HEAD";
        if (!between) this.turn++;
        if (none) {
            this.finish(done);
        } else if (this.chunked) {
            this.wait = "size";
        } else if (this.length === 0) {
            this.finish(done);
        } else {
            this.missing = this.length;
            this.wait = "letters";
        }
    }

    finish(done) {
        done.push({ status: this.status, body: this.parts.join("") });
        this.parts = [];
        this.wait = "status";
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
