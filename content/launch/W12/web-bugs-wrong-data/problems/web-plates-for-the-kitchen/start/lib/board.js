export function inCookingOrder(list) {
  return list.toSorted((a, b) => {
    if (a.plates === b.plates) return a.name.localeCompare(b.name);
    return a.plates > b.plates ? 1 : -1;
  });
}
