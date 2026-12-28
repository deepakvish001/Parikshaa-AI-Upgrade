// The pipeline for one day's pours, each with the member who brought it.
// It runs on the collection "pours"; the names are in the collection "members".
export function poursOf(day) {
  return [
    { $match: { day } },
    { $sort: { _id: 1 } },
    {
      $lookup: {
        from: "members",
        localField: "member",
        foreignField: "_id",
        pipeline: [{ $project: { _id: 0, name: 1, village: 1 } }],
        as: "found",
      },
    },
    {
      $project: {
        _id: 0,
        pour: "$_id",
        litres: 1,
        member: { $ifNull: [{ $first: "$found" }, null] },
      },
    },
  ];
}
