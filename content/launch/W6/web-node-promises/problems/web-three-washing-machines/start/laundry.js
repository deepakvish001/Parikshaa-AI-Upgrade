export async function washAll(bags, wash, machines) {
  return Promise.all(
    bags.map(async (bag) => {
      try {
        return await wash(bag);
      } catch (error) {
        return `Not washed: ${error.message}`;
      }
    }),
  );
}
