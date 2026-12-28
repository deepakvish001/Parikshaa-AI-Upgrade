// The old books have no animal: that was all cow milk.
const animal = { $ifNull: ["$animal", "cow"] };

// Milk with less fat than this is thin.
const limit = { $cond: [{ $eq: ["$animal", "buffalo"] }, 5.5, 3.5] };

// Only a pour that was tested can be thin.
const isThin = { $and: [{ $ne: ["$fat", null] }, { $lt: ["$fat", limit] }] };

// Gives a pipeline that runs on the collection `pours`:
// one line for each centre and each animal.
export function centreAnimals() {
  return [
    {
      $group: {
        _id: { centre: "$centre", animal: animal },
        litres: { $sum: "$litres" },
        pours: { $sum: 1 },
        thin: { $sum: { $cond: [isThin, 1, 0] } },
      },
    },
    { $sort: { "_id.centre": 1, "_id.animal": 1 } },
    { $project: { _id: 0, centre: "$_id.centre", animal: "$_id.animal", litres: 1, pours: 1, thin: 1 } },
  ];
}
