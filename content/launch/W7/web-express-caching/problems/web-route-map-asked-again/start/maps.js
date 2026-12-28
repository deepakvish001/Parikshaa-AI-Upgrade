import { setTimeout as wait } from "node:timers/promises";

const maps = new Map([
  ["47", { version: 7, changedAt: new Date("2026-08-03T06:30:12.480+05:30"), stops: [
    { name: "Swargate", x: 20, y: 150 }, { name: "Deccan", x: 110, y: 90 }, { name: "Shivajinagar", x: 210, y: 40 }] }],
  ["152", { version: 2, changedAt: new Date("2026-07-19T21:05:40.075+05:30"), stops: [
    { name: "Hadapsar", x: 30, y: 40 }, { name: "Pune Station", x: 180, y: 120 }] }],
]);
let count = 0;

// Quick. When the map of a route last changed: { version, changedAt }, or undefined for an unknown route.
export function stamp(route) {
  const map = maps.get(route);
  return map && { version: map.version, changedAt: map.changedAt };
}

// Slow and costly. kind is "json" or "svg"; gives the whole answer as text.
export async function draw(route, kind) {
  count += 1;
  const { stops } = maps.get(route);
  await wait(20);
  if (kind === "json") return JSON.stringify({ route, stops });
  const line = stops.map(({ x, y }) => `${x},${y}`).join(" ");
  const names = stops.map(({ name, x, y }) => `<text x="${x}" y="${y - 8}">${name}</text>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 180"><polyline points="${line}" fill="none" stroke="crimson"/>${names}</svg>`;
}

export const draws = () => count;

// The office moves the last stop a little: a new version, 0.12 seconds after the one before.
export function moveLastStop(route) {
  const map = maps.get(route);
  map.stops.at(-1).x += 5;
  map.version += 1;
  map.changedAt = new Date(map.changedAt.getTime() + 120);
}
