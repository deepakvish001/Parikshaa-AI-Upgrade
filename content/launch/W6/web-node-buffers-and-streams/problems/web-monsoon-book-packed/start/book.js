import { createWriteStream } from "node:fs";
import { Transform } from "node:stream";
import { toMillimetres } from "./rain.js";

export class InMillimetres extends Transform {
  _transform(piece, encoding, done) {
    for (const line of piece.toString().split("\n")) {
      const changed = toMillimetres(line);
      if (changed !== null) this.push(`${changed}\n`);
    }
    done();
  }
}

export async function pack(source, target) {
  source.pipe(new InMillimetres()).pipe(createWriteStream(target));
}
