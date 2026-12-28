const words = process.argv.slice(2);

for (const word of words) {
  const [block, cans] = word.split(":");
  console.log(`Block ${block}: ${cans}`);
}
