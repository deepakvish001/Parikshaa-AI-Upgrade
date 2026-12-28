// The fares, in paise. You cannot change this file.
const fares = new Map([
  ["12A", 1500],
  ["21G", 2250],
  ["Airport", 9900],
]);

// { route: "12A", farePaise: 1500 }, or undefined for a route we do not have.
export const getFare = (route) => (fares.has(route) ? { route, farePaise: fares.get(route) } : undefined);

export function setFare(route, farePaise) {
  if (!Number.isInteger(farePaise)) throw new TypeError(`setFare needs whole paise, got ${farePaise}`);
  fares.set(route, farePaise);
  return getFare(route);
}
