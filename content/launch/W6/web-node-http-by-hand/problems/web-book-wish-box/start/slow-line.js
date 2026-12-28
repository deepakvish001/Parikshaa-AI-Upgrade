import { Readable } from "node:stream";
import { buffer } from "node:stream/consumers";
import { setImmediate as aMoment } from "node:timers/promises";

const PIECE = 5; // bytes

// The village's line is slow: a body comes in pieces of 5 bytes, one after another.
// What you get is a request like any other, with its method, url and headers.
class SlowRequest extends Readable {
  #from;
  #answer;
  #whole;
  #sent = 0;

  constructor(req, res) {
    super({ highWaterMark: 1 });
    this.method = req.method;
    this.url = req.url;
    this.headers = req.headers;
    this.#from = req;
    this.#answer = res;
  }

  async _read() {
    try {
      this.#whole ??= await buffer(this.#from);
    } catch {
      return this.destroy(); // The caller has gone.
    }
    await aMoment();
    if (this.destroyed) return;
    const piece = this.#whole.subarray(this.#sent, this.#sent + PIECE);
    this.#sent += piece.length;
    this.push(piece.length === 0 ? null : piece);
  }

  // As with Node's own request: leaving a for await loop early does no harm…
  [Symbol.asyncIterator]() {
    return this.iterator({ destroyOnReturn: false });
  }

  // …but destroy() hangs up, and an answer that was not given yet is lost.
  _destroy(error, done) {
    if (!this.readableEnded && !this.#answer.writableEnded) this.#from.socket.destroy();
    done(error);
  }
}

export const overTheSlowLine = (req, res) => new SlowRequest(req, res);
