const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

// bytes: an array of numbers from 0 to 255. Returns the code, a string.
function toCode(bytes) {
  // TODO: your code here
  return "";
}

// code: a right code, a string. Returns an array of numbers from 0 to 255.
function fromCode(code) {
  // TODO: your code here
  return [];
}

function main() {
  const lines = require("fs").readFileSync(0, "utf8").split("\n");
  for (const name of ["Buffer", "btoa", "atob"]) delete globalThis[name];
  const out = [];
  for (let i = 1; i <= Number(lines[0]); i++) {
    const inside = lines[i].slice(3, -1);
    if (lines[i][0] === "E") out.push(toCode(Array.from(new TextEncoder().encode(inside))));
    else out.push(new TextDecoder().decode(Uint8Array.from(fromCode(inside))));
  }
  console.log(out.map((s) => '"' + s + '"').join("\n"));
}

main();
