import { setTimeout as wait } from "node:timers/promises";

// The bus depot: slow, sometimes closed, and it counts how often it is asked.
const buses = new Map([
  ["45B", { stops: ["guindy", "saidapet"], minutes: 4, delay: 0 }],
  ["5E", { stops: ["guindy", "adyar"], minutes: 9, delay: 0 }],
  ["21G", { stops: ["adyar", "mylapore"], minutes: 6, delay: 0 }],
]);
let count = 0;
let open = true;

export const stops = ["guindy", "saidapet", "adyar", "mylapore"];

// The buses that come to this stop, the next one first: [{ bus, minutes }]. Rejects when the depot is closed.
export async function askDepot(stop) {
  count += 1;
  // The depot looks into its table at once. Its answer needs a while to reach us.
  const wasOpen = open;
  const answer = [...buses]
    .filter(([, { stops }]) => stops.includes(stop))
    .map(([bus, { minutes, delay }]) => ({ bus, minutes: minutes + delay }))
    .sort((a, b) => a.minutes - b.minutes);
  await wait(60);
  if (!wasOpen) throw new Error("The depot is closed");
  return answer;
}

// Every stop where this bus halts.
export const stopsOf = (bus) => buses.get(bus)?.stops ?? [];

export function setDelay(bus, minutes) {
  if (buses.has(bus)) buses.get(bus).delay = minutes;
}

export const calls = () => count;
export const setOpen = (value) => {
  open = value;
};
