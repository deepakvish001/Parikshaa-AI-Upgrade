import { conductors, salesOfTrips, stops, tripsOn } from "./store.js";

export async function dayReport(day) {
  const trips = await tripsOn(day);
  const [sales, people] = await Promise.all([
    salesOfTrips(trips.map((trip) => trip.id)),
    conductors(trips.map((trip) => trip.conductorId)),
  ]);

  const salesByTrip = new Map(trips.map((trip) => [trip.id, []]));
  for (const sale of sales) salesByTrip.get(sale.tripId).push(sale);

  const topStopByTrip = new Map(trips.map((trip) => [trip.id, topStopId(salesByTrip.get(trip.id))]));
  const stopNames = namesById(await stops(topStopByTrip.values()));
  const conductorNames = namesById(people);

  // Everything is here now: from this line on nothing waits.
  const rows = trips.map((trip) => ({
    trip: trip.id,
    route: trip.route,
    // No conductor is null. One who is no longer in the register is shown by the id.
    conductor: conductorNames.get(trip.conductorId) ?? trip.conductorId,
    tickets: total(salesByTrip.get(trip.id), (sale) => sale.tickets),
    collected: total(salesByTrip.get(trip.id), (sale) => sale.paise),
    topStop: stopNames.get(topStopByTrip.get(trip.id)) ?? null,
  }));

  // By id and not by name: two people may have one name.
  const sums = new Map();
  trips.forEach((trip, i) => {
    if (trip.conductorId === null) return;
    const sum = sums.get(trip.conductorId) ?? { name: rows[i].conductor, trips: 0, collected: 0, bonus: 0 };
    sum.trips += 1;
    sum.collected += rows[i].collected;
    sum.bonus += total(salesByTrip.get(trip.id), bonusOf);
    sums.set(trip.conductorId, sum);
  });

  return {
    day,
    tickets: total(rows, (row) => row.tickets),
    collected: total(rows, (row) => row.collected),
    trips: rows,
    conductors: [...sums.values()].sort((a, b) => b.collected - a.collected),
  };
}

const total = (list, valueOf) => list.reduce((sum, one) => sum + valueOf(one), 0);
const namesById = (records) => new Map(records.map((one) => [one.id, one.name]));
const bonusOf = (sale) => Math.round((sale.paise * 15) / 1000);

function topStopId(sales) {
  const ticketsAt = new Map();
  for (const { stopId, tickets } of sales) ticketsAt.set(stopId, (ticketsAt.get(stopId) ?? 0) + tickets);

  let top = null;
  for (const [stopId, tickets] of ticketsAt) {
    // Only more tickets take the first place, so on a tie the earlier stop keeps it.
    if (top === null || tickets > ticketsAt.get(top)) top = stopId;
  }
  return top;
}
