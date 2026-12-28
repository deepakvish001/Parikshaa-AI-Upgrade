import { createWriteStream } from "node:fs";
import { Transform } from "node:stream";
import { pipeline } from "node:stream/promises";
import { createGzip } from "node:zlib";
import { toMillimetres } from "./rain.js";

export class InMillimetres extends Transform {
  #rest = "";

  _transform(piece, encoding, done) {
    const lines = (this.#rest + piece.toString()).split("\n");
    // What stands after the last "\n" is not a whole line yet.
    this.#rest = lines.pop();
    for (const line of lines) this.#give(line);
    done();
  }

  _flush(done) {
    this.#give(this.#rest);
    done();
  }

  #give(line) {
    if (line === "") return;
    const changed = toMillimetres(line);
    if (changed !== null) this.push(`${changed}\n`);
  }
}

export async function pack(source, target) {
  await pipeline(source, new InMillimetres(), createGzip(), createWriteStream(target));
}
