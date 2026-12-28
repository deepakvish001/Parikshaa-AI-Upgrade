// Gives a pipeline that runs on the collection `pours`:
// one card for each member.
export function memberCards() {
  return [
    // First the order of time, so that "last" and the list mean something.
    { $sort: { at: 1 } },
    {
      $group: {
        _id: "$member",
        name: { $last: "$name" },
        last: { $last: { at: "$at", litres: "$litres" } },
        litres: { $addToSet: "$litres" },
      },
    },
    // The groups come out in no order: sort once more, now the cards.
    { $sort: { _id: 1 } },
    { $project: { _id: 0, member: "$_id", name: 1, last: 1, litres: 1 } },
  ];
}
