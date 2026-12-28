import { read, names } from "./disk.js";
import { addFee } from "./register.js";

const [room, rupees] = process.argv.slice(2);
await addFee({ room, rupees: Number(rupees) });

const fees = JSON.parse(read("fees.json"));
const together = fees.reduce((sum, fee) => sum + fee.rupees, 0);
console.log(`Saved: ${room} ₹${rupees}`);
console.log(`Payments: ${fees.length}, together ₹${together}`);
console.log(`In the folder: ${names().join(", ")}`);
