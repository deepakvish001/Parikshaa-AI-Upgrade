import { conductor, salesOf, stop, tripsOn } from "./store.js";

// The answer is right. It only asks the store far too often.
export async function dayReport(day) {
  const report = { day, tickets: 0, collected: 0, trips: [], conductors: [] };
  const people = new Map();

  for (const trip of await tripsOn(day)) {
    const row = {
      trip: trip.id,
      route: trip.route,
      conductor: null,
      tickets: 0,
      collected: 0,
      topStop: null,
    };
    let bonus = 0;
    const ticketsAt = new Map();

    for (const sale of await salesOf(trip.id)) {
      row.tickets += sale.tickets;
      row.collected += sale.paise;
      bonus += Math.round((sale.paise * 15) / 1000);
      ticketsAt.set(sale.stopId, (ticketsAt.get(sale.stopId) ?? 0) + sale.tickets);
    }

    let topId = null;
    for (const [stopId, tickets] of ticketsAt) {
      if (topId === null || tickets > ticketsAt.get(topId)) topId = stopId;
    }
    if (topId !== null) row.topStop = (await stop(topId)).name;

    if (trip.conductorId !== null) {
      const person = await conductor(trip.conductorId);
      row.conductor = person ? person.name : trip.conductorId;

      const sum = people.get(trip.conductorId) ?? { name: row.conductor, trips: 0, collected: 0, bonus: 0 };
      sum.trips += 1;
      sum.collected += row.collected;
      sum.bonus += bonus;
      people.set(trip.conductorId, sum);
    }

    report.tickets += row.tickets;
    report.collected += row.collected;
    report.trips.push(row);
  }

  report.conductors = [...people.values()].sort((a, b) => b.collected - a.collected);
  return report;
}
