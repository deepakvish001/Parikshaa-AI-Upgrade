import { switchOff } from "./old-scale.js";
import { weighBag } from "./scale.js";

const [bag] = process.argv.slice(2);

const kg = weighBag(bag);
console.log(`${bag}: ${kg} kg`);
