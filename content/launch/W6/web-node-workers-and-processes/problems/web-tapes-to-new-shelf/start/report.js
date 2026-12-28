import { spawn } from "node:child_process";

const copier = spawn(process.execPath, ["copy-tapes.js"]);

copier.stdout.on("data", (piece) => {
  console.log(`A piece of ${piece.length} bytes came`);
});
