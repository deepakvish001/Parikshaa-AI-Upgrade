import { Writable } from "node:stream";

// Counts the rows on their way from the register to the caller, for GET /stats.
export const count = { rows: 0, mostWaiting: 0 };
let gone = 0;

export function startCounting() {
  count.rows = 0;
  count.mostWaiting = 0;
  gone = 0;
}

export function rowRead() {
  count.rows += 1;
  count.mostWaiting = Math.max(count.mostWaiting, count.rows - gone);
}

// The line to the villages is thin: it takes one piece, then the next.
// What you get is a response like any other: writeHead, setHeader, write, end.
class ThinLine extends Writable {
  #res;

  constructor(res) {
    // When 1024 bytes wait at the line, write answers false.
    super({ highWaterMark: 1024 });
    this.#res = res;
    res.on("close", () => this.destroy()); // The caller has gone, or has everything.
  }

  get headersSent() {
    return this.#res.headersSent;
  }
  get statusCode() {
    return this.#res.statusCode;
  }
  set statusCode(status) {
    this.#res.statusCode = status;
  }
  setHeader(name, value) {
    this.#res.setHeader(name, value);
    return this;
  }
  writeHead(...head) {
    this.#res.writeHead(...head);
    return this;
  }

  _write(piece, encoding, done) {
    setImmediate(() => {
      // Every row is one object, so each } that leaves is a row that has gone.
      gone += piece.toString("latin1").split("}").length - 1;
      this.#res.write(piece, done);
    });
  }
  _final(done) {
    this.#res.end(done);
  }
}

export const overTheThinLine = (res) => new ThinLine(res);
