import { createWriteStream } from "node:fs";

export function keep(source, name) {
  return new Promise((resolve, reject) => {
    const file = createWriteStream(name);
    source.pipe(file);
    file.on("finish", resolve);
    file.on("error", reject);
  });
}
