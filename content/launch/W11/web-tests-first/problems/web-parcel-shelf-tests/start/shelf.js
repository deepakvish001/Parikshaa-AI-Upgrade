export const PLACES = 4;

// shelf[0] is place 1. Yesterday's parcels are still there.
const shelf = ["NSK-2207", "NSK-2215", null, null];

export function whereIs(slip) {
  const at = shelf.indexOf(slip);
  return at === -1 ? null : at + 1;
}

export function putUp(slip) {
  const there = whereIs(slip);
  if (there !== null) return there;
  const free = shelf.indexOf(null);
  if (free === -1) return null;
  shelf[free] = slip;
  return free + 1;
}

export function giveBack(slip) {
  const place = whereIs(slip);
  if (place !== null) shelf[place - 1] = null;
  return place;
}

export function freePlaces() {
  return shelf.filter((slip) => slip === null).length;
}

export function clearShelf() {
  shelf.fill(null);
}
