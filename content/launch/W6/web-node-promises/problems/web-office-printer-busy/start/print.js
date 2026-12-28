import { ring } from "./printer.js";
import { tryAgain } from "./retry.js";

const [page] = process.argv.slice(2);

try {
  const sheets = await tryAgain(() => ring(page));
  console.log(`${page}: ${sheets} sheets`);
} catch (error) {
  console.error(`${page}: ${error.message}`);
  process.exitCode = 1;
}
