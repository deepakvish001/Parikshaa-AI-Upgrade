import fs from "node:fs";
import { syncBuiltinESMExports } from "node:module";

// Loaded before diary.js. It plays the second keeper, who writes a page in the very moment in which
// diary.js begins to write one. OTHER_KEEPER says which: "july/16.txt 3 mm, noted by Tara". Without it nothing happens.
const [page, ...words] = (process.env.OTHER_KEEPER ?? "").split(" ");
const { writeFileSync } = fs;

let written = page === "";
function theOtherWrites() {
  if (written) return;
  written = true;
  writeFileSync(page, `${words.join(" ")}\n`);
}

const writes = ["writeFile", "appendFile", "createWriteStream", "copyFile", "link", "rename", "cp"];
const always = () => true;
// Opening a file only to read it is no writing.
const toWrite = ([, flags]) => flags !== undefined && flags !== "r" && flags !== 0 && typeof flags !== "function";

function watch(place, name, isWriting) {
  const real = place[name];
  if (typeof real !== "function") return;
  place[name] = function (...args) {
    if (isWriting(args)) theOtherWrites();
    return real.apply(this, args);
  };
}

for (const place of [fs, fs.promises]) {
  for (const name of writes) {
    watch(place, name, always);
    watch(place, `${name}Sync`, always);
  }
  watch(place, "open", toWrite);
  watch(place, "openSync", toWrite);
}
syncBuiltinESMExports();
