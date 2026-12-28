import { setTimeout as pause } from "node:timers/promises";

// The depot's register. Every look and every change takes a moment.
const buses = [
  { no: "4107", seats: 32, state: "ready", km: 81240 },
  { no: "4112", seats: 32, state: "workshop", km: 120415 },
  { no: "4120", seats: 40, state: "ready", km: 56008 },
  { no: "4133", seats: 40, state: "workshop", km: 97350 },
];
const duties = [
  { id: 1, bus: "4107", driver: "Sunil Jadhav", shift: "morning" },
  { id: 2, bus: "4120", driver: "Rekha More", shift: "morning" },
  { id: 3, bus: "4107", driver: "Anwar Shaikh", shift: "evening" },
  { id: 4, bus: "4120", driver: "Deepa Pawar", shift: "evening" },
];
let lastId = 4;

export async function allBuses() {
  await pause(15);
  return buses.map((bus) => ({ ...bus }));
}

export async function findBus(no) {
  return (await allBuses()).find((bus) => bus.no === no);
}

// Gives the bus back as it is now. A reading lower than the last one is an error.
export async function saveReading(no, km) {
  await pause(15);
  const bus = buses.find((one) => one.no === no);
  if (km < bus.km) throw Object.assign(new Error("The reading cannot go back"), { status: 409 });
  bus.km = km;
  return { ...bus };
}

export async function allDuties() {
  await pause(15);
  return duties.map((duty) => ({ ...duty }));
}

export async function addDuty(duty) {
  await pause(15);
  const made = { id: ++lastId, ...duty };
  duties.push(made);
  return { ...made };
}

// true when there was such a duty.
export async function removeDuty(id) {
  await pause(15);
  const place = duties.findIndex((duty) => duty.id === id);
  if (place === -1) return false;
  duties.splice(place, 1);
  return true;
}
