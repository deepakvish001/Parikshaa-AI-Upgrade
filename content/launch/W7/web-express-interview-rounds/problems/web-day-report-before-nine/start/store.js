import { readFileSync } from "node:fs";
import { setTimeout as pause } from "node:timers/promises";

const data = JSON.parse(readFileSync("data.json", "utf8"));
let calls = 0;

// Every function below that is called by the report is one trip to the database.
async function ask(rows) {
  calls += 1;
  await pause(4);
  return structuredClone(rows);
}

// The trips of a day, in the order of the day's list.
export const tripsOn = (day) => ask(data.trips.filter((trip) => trip.day === day));

// The sales of one trip, or of many trips mixed together: always the oldest sale first.
export const salesOf = (tripId) => ask(data.sales.filter((sale) => sale.tripId === tripId));
export const salesOfTrips = (tripIds) => ask(pick(data.sales, "tripId", tripIds));

// One record, or null when there is none.
export const conductor = (id) => ask(data.conductors.find((one) => one.id === id) ?? null);
export const stop = (id) => ask(data.stops.find((one) => one.id === id) ?? null);

// Many records: each one that is found, once, in the order of the register.
export const conductors = (ids) => ask(pick(data.conductors, "id", ids));
export const stops = (ids) => ask(pick(data.stops, "id", ids));

function pick(rows, field, wanted) {
  const ids = new Set(wanted);
  return rows.filter((row) => ids.has(row[field]));
}

// For server.js alone.
export const callsSoFar = () => calls;
export const addSale = (sale) => data.sales.push(sale);
export const renameConductor = (id, name) => {
  data.conductors.find((one) => one.id === id).name = name;
};
