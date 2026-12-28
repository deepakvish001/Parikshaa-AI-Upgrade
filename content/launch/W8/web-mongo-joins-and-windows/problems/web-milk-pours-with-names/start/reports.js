// The pipeline for one day's pours, each with the member who brought it.
// It runs on the collection "pours"; the names are in the collection "members".
export function poursOf(day) {
  return [
    { $match: { day } },
    // Next stages: find the member of each pour, then give the fields their shape.
  ];
}
