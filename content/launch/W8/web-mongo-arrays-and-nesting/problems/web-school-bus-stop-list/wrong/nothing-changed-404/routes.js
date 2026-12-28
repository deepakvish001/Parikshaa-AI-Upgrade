// `routes` is the collection. One document looks like this:
//
//   { _id: "Route 2", stops: ["School", "Rice Mill", "Old Bridge"] }
//
// Each function gives a promise of true, or of false when there is no such route.

/** Puts `stops`, a list of names, at the end of the route. No stop is ever there twice. */
export async function addStops(routes, id, stops) {
  const result = await routes.updateOne({ _id: id }, { $addToSet: { stops: { $each: stops } } });
  return result.modifiedCount === 1;
}

/** Takes the stop with this name out of the route. */
export async function removeStop(routes, id, stop) {
  const result = await routes.updateOne({ _id: id }, { $pull: { stops: stop } });
  return result.modifiedCount === 1;
}

/** Takes away one stop: the first when `end` is "first", the last when it is "last". */
export async function cutEnd(routes, id, end) {
  const result = await routes.updateOne({ _id: id }, { $pop: { stops: end === "first" ? -1 : 1 } });
  return result.modifiedCount === 1;
}
