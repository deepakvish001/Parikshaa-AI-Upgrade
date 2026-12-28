// The pipeline for one member's bill: a line for each pour, with the rate of its day.
// It runs on the collection "pours"; the rates are in the collection "rates".
export function billLines(member, from, to) {
  return [
    { $match: { member, day: { $gte: from, $lte: to } } },
    // Next stages: the order, the rate that was valid on the day, the money.
  ];
}
