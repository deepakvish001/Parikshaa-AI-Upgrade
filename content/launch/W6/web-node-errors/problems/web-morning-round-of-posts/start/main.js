import { lines, names } from "./posts.js";
import { round } from "./round.js";

setTimeout(() => {
  console.log("still running");
  process.exit(3);
}, 1500).unref();

try {
  const readings = await round(names);
  names.forEach((name, i) => console.log(`${name}: ${readings[i]} mm`));
  console.log(`readings: ${readings.length}`);
} catch (error) {
  console.log(`round failed: ${error.message}`);
  for (const one of error.errors ?? []) {
    console.log(`- ${one.message}`);
    console.log(`  because: ${one.cause?.message} (${one.cause?.code})`);
  }
  process.exitCode = 2;
}

if (process.argv.includes("--lines")) {
  console.log(`most lines open together: ${lines.most}`);
  console.log(`lines open at the end: ${lines.open}`);
}
