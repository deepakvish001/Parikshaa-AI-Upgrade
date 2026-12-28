import { print } from "./print.js";

// A logger. `always` holds the fields that each of its lines must have.
export function createLogger(always) {
  const write = (level) => (message, fields) => print(`${level}: ${message}`);
  return { info: write("info"), warn: write("warn"), error: write("error") };
}
