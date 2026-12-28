export async function washAll(bags, wash, machines) {
  const slips = [];
  const running = [];

  for (const [i, bag] of bags.entries()) {
    if (running.length === machines) await running.shift();
    running.push(
      wash(bag).then(
        (slip) => (slips[i] = slip),
        (error) => (slips[i] = `Not washed: ${error.message}`),
      ),
    );
  }

  await Promise.all(running);
  return slips;
}
