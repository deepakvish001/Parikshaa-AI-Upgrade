export async function washAll(bags, wash, machines) {
  const slips = [];

  for (let i = 0; i < bags.length; i += machines) {
    const batch = await Promise.allSettled(bags.slice(i, i + machines).map((bag) => wash(bag)));
    for (const { status, value, reason } of batch) {
      slips.push(status === "fulfilled" ? value : `Not washed: ${reason.message}`);
    }
  }

  return slips;
}
