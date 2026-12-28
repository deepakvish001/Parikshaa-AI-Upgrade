// The best three places of each centre in one month, such as "2026-12".
// "db" has the collections "pours" and "members".
export async function podium(db, month) {
  return db
    .collection("pours")
    .aggregate([
      { $match: { day: { $gte: `${month}-01`, $lte: `${month}-31` } } },
      { $group: { _id: { centre: "$centre", member: "$member" }, litres: { $sum: "$litres" } } },
      { $project: { _id: 0, centre: "$_id.centre", member: "$_id.member", litres: 1 } },
      { $sort: { centre: 1, litres: -1, member: 1 } },
      // Still missing: the places, who is on the podium, the names and the best pours.
    ])
    .toArray();
}
