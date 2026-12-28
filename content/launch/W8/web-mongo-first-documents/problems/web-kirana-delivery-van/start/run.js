// Ready: reads the van's list, calls your unload(items) and prints how many came in.
import { readFile } from "node:fs/promises";
import { unload } from "./unload.js";

const items = JSON.parse(await readFile(process.argv[2], "utf8"));

try {
  console.log(`Added ${await unload(items)}`);
} catch (error) {
  console.error(`Not everything was added: ${error.message}`);
  process.exitCode = 1;
}

// A finished program ends before this. Only one that is still held open gets here.
setTimeout(() => {
  console.error("The program is still open: something was not closed");
  process.exit(1);
}, 1000).unref();
