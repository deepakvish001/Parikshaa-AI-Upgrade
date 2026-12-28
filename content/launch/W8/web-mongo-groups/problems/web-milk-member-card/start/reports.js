// Gives a pipeline that runs on the collection `pours`:
// one card for each member.
export function memberCards() {
  return [
    // So far only the member numbers. The name, the last pour and all litres are missing.
    { $group: { _id: "$member" } },
    { $sort: { _id: 1 } },
    { $project: { _id: 0, member: "$_id" } },
  ];
}
