import bags from "./bags.json" with { type: "json" };
import { washAll } from "./laundry.js";
import { wash } from "./machine.js";

const machines = Number(process.argv[2]);
const slips = await washAll([...bags], wash, machines);

bags.forEach((bag, i) => console.log(`${bag.room}: ${slips[i]}`));
console.log(`Slips: ${slips.length}`);
