const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

// bytes: an array of numbers from 0 to 255. Returns the code, a string.
function toCode(bytes) {
  let out = "";
  for (let i = 0; i < bytes.length; i += 3) {
    const have = Math.min(3, bytes.length - i);
    const group = (bytes[i] << 16) | ((have > 1 ? bytes[i + 1] : 0) << 8) | (have > 2 ? bytes[i + 2] : 0);
    for (let k = 0; k < 4; k++) {
      out += k < 2 || have === 3 ? LETTERS[(group >> (18 - 6 * k)) & 63] : "=";
    }
  }
  return out;
}

// code: a right code, a string. Returns an array of numbers from 0 to 255.
function fromCode(code) {
  const bytes = [];
  for (let i = 0; i < code.length; i += 4) {
    let group = 0;
    let letters = 0;
    for (let k = 0; k < 4; k++) {
      const letter = code[i + k];
      if (letter !== "=") letters++;
      group = (group << 6) | (letter === "=" ? 0 : LETTERS.indexOf(letter));
    }
    for (let k = 0; k < letters - 1; k++) bytes.push((group >> (16 - 8 * k)) & 255);
  }
  return bytes;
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
