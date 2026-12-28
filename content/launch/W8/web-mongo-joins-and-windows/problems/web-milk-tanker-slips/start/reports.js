// One page of a tanker's slips, and how many slips the tanker has in all.
// "envelopes" is the collection; page starts at 1, page and size are numbers.
export async function slipPage(envelopes, { tanker, page, size }) {
  const slips = await envelopes
    .aggregate([
      { $match: { "slip.tanker": tanker } },
      // The order, the page, the slip out of its envelope, its good cans ...
    ])
    .toArray();
  return { total: 0, slips };
}
