import { print } from "./print.js";

const SECRETS = ["password", "token"];

// JSON.stringify asks this for every field, however deep it lies.
const hideSecrets = (name, value) => (SECRETS.includes(name) ? "[hidden]" : value);

let always = {};

// A logger. `fields` are what each of its lines must have.
export function createLogger(fields) {
  always = fields;
  const write = (level) => (message, fields) => {
    const line = { level, time: new Date().toISOString(), message, ...always, ...fields };
    print(JSON.stringify(line, hideSecrets));
  };
  return { info: write("info"), warn: write("warn"), error: write("error") };
}
