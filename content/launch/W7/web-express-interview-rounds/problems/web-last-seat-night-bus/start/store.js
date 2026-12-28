import { setTimeout as pause } from "node:timers/promises";

// Trips and bookings. The register is on another machine, so each call takes a moment.
const trips = new Map(
  [
    { id: "N7", from: "Pune", to: "Nagpur", leavesAt: "2026-12-28T21:30:00+05:30", farePaise: 85000, seatsLeft: 1 },
    { id: "N12", from: "Pune", to: "Hubballi", leavesAt: "2026-12-28T22:15:00+05:30", farePaise: 61555, seatsLeft: 9 },
    { id: "N15", from: "Pune", to: "Indore", leavesAt: "2026-12-28T20:45:00+05:30", farePaise: 78000, seatsLeft: 3 },
  ].map((trip) => [trip.id, trip]),
);
const bookings = new Map();
let lastId = 0;

const copy = (thing) => (thing ? { ...thing } : undefined);

export const store = {
  // The trip, or undefined.
  async readTrip(id) {
    await pause(15);
    return copy(trips.get(id));
  },
  async writeTrip(trip) {
    await pause(15);
    trips.set(trip.id, copy(trip));
  },
  // Gives the booking back with its new id, a number.
  async addBooking(booking) {
    await pause(15);
    const made = { id: ++lastId, ...booking };
    bookings.set(made.id, made);
    return copy(made);
  },
  // The booking, or undefined.
  async readBooking(id) {
    await pause(15);
    return copy(bookings.get(id));
  },
  async removeBooking(id) {
    await pause(15);
    bookings.delete(id);
  },
};
