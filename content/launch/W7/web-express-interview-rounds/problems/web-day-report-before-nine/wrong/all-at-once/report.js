import { conductor, salesOf, stop, tripsOn } from "./store.js";

export async function dayReport(day) {
  const trips = await tripsOn(day);
  const rows = await Promise.all(trips.map(readTrip));

  const people = new Map();
  rows.forEach(({ row, bonus }, i) => {
    const id = trips[i].conductorId;
    if (id === null) return;
    const sum = people.get(id) ?? { name: row.conductor, trips: 0, collected: 0, bonus: 0 };
    sum.trips += 1;
    sum.collected += row.collected;
    sum.bonus += bonus;
    people.set(id, sum);
  });

  return {
    day,
    tickets: rows.reduce((sum, { row }) => sum + row.tickets, 0),
    collected: rows.reduce((sum, { row }) => sum + row.collected, 0),
    trips: rows.map(({ row }) => row),
    conductors: [...people.values()].sort((a, b) => b.collected - a.collected),
  };
}

// All trips are read side by side, so nobody waits for the one before.
async function readTrip(trip) {
  const [sales, person] = await Promise.all([
    salesOf(trip.id),
    trip.conductorId === null ? null : conductor(trip.conductorId),
  ]);

  const row = {
    trip: trip.id,
    route: trip.route,
    conductor: person?.name ?? trip.conductorId,
    tickets: 0,
    collected: 0,
    topStop: null,
  };
  let bonus = 0;
  const ticketsAt = new Map();
  for (const sale of sales) {
    row.tickets += sale.tickets;
    row.collected += sale.paise;
    bonus += Math.round((sale.paise * 15) / 1000);
    ticketsAt.set(sale.stopId, (ticketsAt.get(sale.stopId) ?? 0) + sale.tickets);
  }

  const [top] = [...ticketsAt].sort((a, b) => b[1] - a[1]);
  if (top) row.topStop = (await stop(top[0])).name;
  return { row, bonus };
}
