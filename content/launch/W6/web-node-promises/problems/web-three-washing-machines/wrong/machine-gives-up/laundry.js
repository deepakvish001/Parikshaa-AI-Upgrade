export async function washAll(bags, wash, machines) {
  const slips = [];
  let next = 0;

  async function runMachine() {
    let place;
    try {
      while (next < bags.length) {
        place = next;
        next += 1;
        slips[place] = await wash(bags[place]);
      }
    } catch (error) {
      slips[place] = `Not washed: ${error.message}`;
    }
  }

  await Promise.all(Array.from({ length: machines }, runMachine));
  return slips;
}
