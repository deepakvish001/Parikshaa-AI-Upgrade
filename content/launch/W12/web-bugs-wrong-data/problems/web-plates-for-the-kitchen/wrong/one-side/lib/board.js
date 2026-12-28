export function inCookingOrder(list) {
  return list.toSorted((a, b) => Number(a.plates) - Number(b.plates) || a.name.localeCompare(b.name));
}
