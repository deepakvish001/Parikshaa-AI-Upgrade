// One page of a tanker's slips, and how many slips the tanker has in all.
// "envelopes" is the collection; page starts at 1, page and size are numbers.
export async function slipPage(envelopes, { tanker, page, size }) {
  const onePage = [
    { $skip: (page - 1) * size },
    { $limit: size },
    { $sort: { "slip.no": 1 } },
    { $replaceRoot: { newRoot: "$slip" } },
    { $set: { cans: goodCans } },
    { $set: { paise: { $sum: "$cans.paise" }, centres: names } },
  ];
  const [answer] = await envelopes
    .aggregate([
      { $match: { "slip.tanker": tanker } },
      { $facet: { all: [{ $count: "n" }], slips: onePage } },
      { $project: { total: { $ifNull: [{ $first: "$all.n" }, 0] }, slips: 1 } },
    ])
    .toArray();
  return answer;
}

// The cans that are not sour, each with its money.
const goodCans = {
  $map: {
    input: { $filter: { input: "$cans", as: "can", cond: { $eq: ["$$can.sour", false] } } },
    as: "can",
    in: {
      centre: "$$can.centre",
      litres: "$$can.litres",
      paise: { $multiply: ["$$can.litres", "$$can.rate"] },
    },
  },
};

// "Kagal, Bidri": a comma only between two names.
const names = {
  $reduce: {
    input: "$cans.centre",
    initialValue: "",
    in: {
      $cond: [{ $eq: ["$$value", ""] }, "$$this", { $concat: ["$$value", ", ", "$$this"] }],
    },
  },
};
