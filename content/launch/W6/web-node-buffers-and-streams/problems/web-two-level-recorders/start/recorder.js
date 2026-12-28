import { Writable } from "node:stream";

// So many readings may wait in a recorder. From then on write() gives false, until "drain".
export const ROOM = 4;

// { name, ms, jamsAt }: takes `ms` for each reading. At reading number `jamsAt`, or at the "end", it breaks.
export class Recorder extends Writable {
  most = 0;
  #written = [];
  #finished = false;

  constructor({ name, ms, jamsAt }) {
    super({ objectMode: true, highWaterMark: ROOM });
    Object.assign(this, { name, ms, jamsAt });
  }

  write(...args) {
    const roomLeft = super.write(...args);
    this.most = Math.max(this.most, this.writableLength);
    return roomLeft;
  }

  _write(reading, encoding, done) {
    this.#later(() => {
      if (this.#written.length + 1 === this.jamsAt) return done(this.#jam());
      this.#written.push(reading);
      done();
    });
  }

  _final(done) {
    this.#later(() => {
      if (this.jamsAt === "end") return done(this.#jam());
      this.#finished = true;
      done();
    });
  }

  told(readings) {
    const inOrder = this.#written.every((reading, i) => reading === 41000 + i);
    const what = inOrder ? `${this.#written.length} of ${readings} readings` : "readings in a wrong order";
    return `${what}, ${this.#finished ? "finished" : "not finished"}`;
  }

  #later(work) {
    if (this.ms === 0) setImmediate(work);
    else setTimeout(work, this.ms);
  }

  #jam() {
    this.brokenBy = Object.assign(new Error(`${this.name} is jammed`), { code: "JAMMED" });
    return this.brokenBy;
  }
}
