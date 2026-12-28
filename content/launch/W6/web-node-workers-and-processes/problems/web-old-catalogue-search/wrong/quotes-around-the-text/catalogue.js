import { exec } from "node:child_process";
import { promisify } from "node:util";

const run = promisify(exec);

// The lines that old-search.js prints for this text, as a list.
export async function search(text) {
  try {
    const { stdout } = await run(`"${process.execPath}" old-search.js -- "${text}"`);
    return stdout.trimEnd().split("\n");
  } catch (error) {
    if (error.code === 1) return []; // Nothing found is an answer, not a failure.
    throw error;
  }
}
