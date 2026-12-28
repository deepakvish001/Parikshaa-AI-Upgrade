import { once } from "node:events";
import { createWriteStream } from "node:fs";
import { Transform } from "node:stream";
import { StringDecoder } from "node:string_decoder";
import { createGzip } from "node:zlib";
import { toMillimetres } from "./rain.js";

export class InMillimetres extends Transform {
  #decoder = new StringDecoder("utf8");
  #rest = "";

  _transform(piece, encoding, done) {
    const lines = (this.#rest + this.#decoder.write(piece)).split("\n");
    // What stands after the last "\n" is not a whole line yet.
    this.#rest = lines.pop();
    for (const line of lines) this.#give(line);
    done();
  }

  _flush(done) {
    this.#give(this.#rest + this.#decoder.end());
    done();
  }

  #give(line) {
    if (line === "") return;
    const changed = toMillimetres(line);
    if (changed !== null) this.push(`${changed}\n`);
  }
}

export async function pack(source, target) {
  const file = createWriteStream(target);
  source.pipe(new InMillimetres()).pipe(createGzip()).pipe(file);
  await once(file, "finish");
}
