import { print } from "./print.js";

const SECRETS = ["password", "token"];

// A logger. `always` holds the fields that each of its lines must have.
export function createLogger(always) {
  const write = (level) => (message, fields) => {
    const line = { level, time: new Date().toISOString(), message, ...always, ...fields };
    for (const name of SECRETS) if (name in line) line[name] = "[hidden]";
    print(JSON.stringify(line));
  };
  return { info: write("info"), warn: write("warn"), error: write("error") };
}
