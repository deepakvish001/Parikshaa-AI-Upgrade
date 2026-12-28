import { setTimeout as wait } from "node:timers/promises";

const routes = new Map([
  ["23", { name: "Charbagh to Gomti Nagar", fare: 20, lastBus: "22:15" }],
  ["45", { name: "Alambagh to Aminabad", fare: 15, lastBus: "21:40" }],
]);

// The depot's old computer is slow: 10 ms to find, 25 ms to save.
export async function find(no) {
  await wait(10);
  const route = routes.get(no);
  return route && { ...route };
}

export async function save(no, route) {
  await wait(25);
  routes.set(no, { ...route });
}

// The three fields of a route from a request's body, or null if one is missing or wrong.
export function readRoute(body) {
  const { name, fare, lastBus } = body ?? {};
  if (typeof name !== "string" || name.trim() === "") return null;
  if (!Number.isInteger(fare) || fare < 1) return null;
  if (typeof lastBus !== "string" || !/^([01]\d|2[0-3]):[0-5]\d$/.test(lastBus)) return null;
  return { name, fare, lastBus };
}
