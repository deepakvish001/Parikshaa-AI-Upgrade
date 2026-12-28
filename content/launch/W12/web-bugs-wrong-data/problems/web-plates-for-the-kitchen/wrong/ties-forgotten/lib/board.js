export function inCookingOrder(list) {
  return list.toSorted((a, b) => a.plates - b.plates);
}
