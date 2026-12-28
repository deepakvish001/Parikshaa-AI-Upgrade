import { names } from "./geyser.js";
import { firstReady } from "./water.js";

const ms = Number(process.argv[2]);

try {
  console.log(`Hot water from ${await firstReady(names, ms)}`);
} catch (error) {
  console.log(`No hot water: ${error.message}`);
}
