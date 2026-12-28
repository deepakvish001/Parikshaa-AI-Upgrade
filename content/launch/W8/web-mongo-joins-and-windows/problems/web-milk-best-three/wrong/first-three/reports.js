// The best three places of each centre in one month, such as "2026-12".
// "db" has the collections "pours" and "members".
export async function podium(db, month) {
  return db
    .collection("pours")
    .aggregate([
      { $match: { day: { $gte: `${month}-01`, $lte: `${month}-31` } } },

      // One line for each member at each centre. The largest pour comes first, the earlier day before the later.
      { $sort: { litres: -1, day: 1 } },
      {
        $group: {
          _id: { centre: "$centre", member: "$member" },
          litres: { $sum: "$litres" },
          best: { $first: { day: "$day", litres: "$litres" } },
        },
      },

      // The place among the members of the same centre.
      {
        $setWindowFields: {
          partitionBy: "$_id.centre",
          sortBy: { litres: -1 },
          output: { place: { $rank: {} } },
        },
      },
      // The first three of each centre.
      { $sort: { litres: -1, "_id.member": 1 } },
      { $group: { _id: "$_id.centre", all: { $push: "$$ROOT" } } },
      { $project: { all: { $slice: ["$all", 3] } } },
      { $unwind: "$all" },
      { $replaceRoot: { newRoot: "$all" } },

      { $lookup: { from: "members", localField: "_id.member", foreignField: "_id", as: "who" } },
      {
        $project: {
          _id: 0,
          centre: "$_id.centre",
          place: 1,
          member: "$_id.member",
          name: { $first: "$who.name" },
          litres: 1,
          best: 1,
        },
      },
      { $sort: { centre: 1, place: 1, member: 1 } },
    ])
    .toArray();
}
