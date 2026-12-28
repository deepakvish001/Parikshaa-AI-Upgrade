export async function washAll(bags, wash, machines) {
  const slips = [];
  const waiting = [...bags];

  async function runMachine() {
    while (waiting.length > 0) {
      const bag = waiting.shift();
      try {
        slips.push(await wash(bag));
      } catch (error) {
        slips.push(`Not washed: ${error.message}`);
      }
    }
  }

  await Promise.all(Array.from({ length: machines }, runMachine));
  return slips;
}
