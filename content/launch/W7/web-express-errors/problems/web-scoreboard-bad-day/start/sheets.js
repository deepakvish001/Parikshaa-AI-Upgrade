import { readFile } from "node:fs";

// Reads one sheet of the scoreboard, then calls done(error) or done(null, sheet).
export function readSheet(name, done) {
  readFile(`sheets/${name}.json`, "utf8", (error, text) => {
    if (error) return done(error);
    let sheet;
    try {
      sheet = JSON.parse(text);
    } catch (broken) {
      return done(broken);
    }
    done(null, sheet);
  });
}
