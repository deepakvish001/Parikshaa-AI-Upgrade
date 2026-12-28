import { closeSync, mkdirSync, openSync, readdirSync, readFileSync } from "node:fs";
import { camera } from "./camera.js";
import { keep } from "./keep.js";

const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const folder = () => readdirSync("photos").sort();

// Looks for up to 200 ms whether something has come true.
async function soon(isTrue) {
  for (let i = 0; i < 40 && !isTrue(); i += 1) await pause(5);
  return isTrue();
}

// A new file always gets the lowest free number: a higher one means that something was left open.
function freeNumber() {
  const number = openSync("main.js");
  closeSync(number);
  return number;
}

mkdirSync("photos", { recursive: true });

// "photos/noon.jpg whole The gate is shut." or "photos/noon.jpg breaks 2 The gate is shut."
for (const line of readFileSync(process.argv[2], "utf8").split("\n")) {
  const found = /^(\S+) (?:whole|breaks (\d+)) (.+)$/.exec(line);
  if (found === null) continue;
  const [, name, breaksAfter, picture] = found;
  console.log(name);

  const free = freeNumber();
  const source = camera(picture, breaksAfter === undefined ? Infinity : Number(breaksAfter), async () => {
    await soon(() => source.destroyed || folder().some((file) => name.endsWith(file.replace(/\.part$/, "")) && file.endsWith(".part")));
    console.log(`  while it comes: ${folder().join(", ")}`);
  });

  let guard;
  const noAnswer = new Promise((resolve) => (guard = setTimeout(resolve, 1500, "keep() gives no answer")));
  const kept = keep(source, name).then(
    () => "kept",
    (error) => `failed: ${error?.code}${error?.code === "LINE_BROKE" && error !== source.brokenBy ? ", but not the camera's own error" : ""}`,
  );
  console.log(`  ${await Promise.race([kept, noAnswer])}`);
  clearTimeout(guard);

  if (!source.destroyed) console.log("  the camera's stream is still open");
  if (!(await soon(() => freeNumber() === free))) console.log("  a file is still open");
  console.log(`  photos: ${folder().map((file) => `${file} "${readFileSync(`photos/${file}`)}"`).join(", ") || "empty"}`);
}
process.exit();
