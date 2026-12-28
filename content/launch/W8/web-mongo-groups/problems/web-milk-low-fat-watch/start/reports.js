// Gives a pipeline that runs on the collection `pours`:
// one line for each centre and each animal.
export function centreAnimals() {
  return [
    // So far one line for each centre: cow and buffalo milk are mixed.
    { $group: { _id: "$centre", litres: { $sum: "$litres" }, pours: { $sum: 1 } } },
    { $sort: { _id: 1 } },
  ];
}
