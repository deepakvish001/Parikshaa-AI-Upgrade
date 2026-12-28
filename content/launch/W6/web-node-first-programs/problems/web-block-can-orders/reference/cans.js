const words = process.argv.slice(2);

if (words.length === 0) {
  console.error("No orders");
  process.exitCode = 1;
}

for (const word of words) {
  const [block, cans] = word.split(":");
  if (!/^[A-D]:\d+$/.test(word)) {
    console.error(`Cannot read ${word}`);
    process.exitCode = 1;
  } else {
    console.log(`Block ${block}: ${Number(cans)}`);
  }
}
