import { switchOff } from "./old-scale.js";
import { weighBag } from "./scale.js";

const [bag] = process.argv.slice(2);

try {
  const kg = await weighBag(bag);
  console.log(`${bag}: ${kg} kg`);
} catch (error) {
  console.error(`${bag}: ${error.message}`);
  process.exitCode = 1;
} finally {
  switchOff();
}
