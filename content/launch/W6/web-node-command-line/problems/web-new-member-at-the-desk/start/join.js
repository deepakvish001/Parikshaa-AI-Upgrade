import { createInterface } from "node:readline/promises";

const rl = createInterface({ input: process.stdin, output: process.stdout });

const name = await rl.question("Name: ");
const village = await rl.question("Village: ");
const phone = await rl.question("Phone: ");
rl.close();

console.log("MEMBER CARD");
console.log(`${name}, ${village}`);
console.log(`Phone ${phone}`);
