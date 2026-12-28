// The pipeline for one member's bill: a line for each pour, with the rate of its day.
// It runs on the collection "pours"; the rates are in the collection "rates".
export function billLines(member, from, to) {
  return [
    { $match: { member, day: { $gte: from, $lte: to } } },
    { $sort: { day: 1, session: -1 } }, // "morning" comes after "evening" in the alphabet
    {
      $lookup: {
        from: "rates",
        let: { animal: "$animal", day: "$day" },
        pipeline: [
          { $match: { $expr: { $and: [{ $eq: ["$animal", "$$animal"] }, { $lte: ["$from", "$$day"] }] } } },
          { $sort: { from: -1 } },
          { $limit: 1 },
        ],
        as: "valid",
      },
    },
    { $set: { rate: { $ifNull: [{ $first: "$valid.paise" }, null] } } },
    {
      $project: {
        _id: 0, day: 1, session: 1, animal: 1, litres: 1, rate: 1,
        paise: { $multiply: ["$litres", "$rate"] },
      },
    },
  ];
}
