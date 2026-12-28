import { basename } from "node:path";
import { pipeline } from "node:stream/promises";
import { parseArgs } from "node:util";
import { wireless } from "./wireless.js";
import { toText } from "./stage.js";

// node main.js <report> [more reports] [--piece=5] [--dies-after=40]
const { values, positionals: files } = parseArgs({
  allowPositionals: true,
  options: { piece: { type: "string", default: "5" }, "dies-after": { type: "string", default: "Infinity" } },
});

// With one report every step is told; several come in at once and are told at the end.
const tell = files.length === 1 ? console.log : () => {};

async function receive(file) {
  let whole = "";
  await pipeline(
    wireless(file, Number(values.piece), Number(values["dies-after"]), tell),
    toText,
    async (texts) => {
      for await (const text of texts) {
        if (text === "") continue;
        tell(`  text ${JSON.stringify(text)}`);
        whole += text;
      }
    },
  );
  return `${basename(file)}: ${whole.trimEnd()}`;
}

for (const line of await Promise.all(files.map(receive))) console.log(line);
