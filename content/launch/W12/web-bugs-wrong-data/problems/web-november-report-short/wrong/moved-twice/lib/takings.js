import { dayOf } from "./days.js";

// One line for each day with a booking: how many, and the rupees together.
export function takings(bookings, from, to) {
  const first = new Date(`${from}T00:00:00+05:30`);
  const last = new Date(`${to}T23:59:59+05:30`);
  const days = new Map();
  for (const booking of bookings) {
    const start = new Date(Date.parse(booking.start) + 5.5 * 60 * 60 * 1000);
    if (start < first || start > last) continue;
    const day = dayOf(start);
    const line = days.get(day) ?? { day, bookings: 0, rupees: 0 };
    line.bookings += 1;
    line.rupees += booking.rupees;
    days.set(day, line);
  }
  return [...days.values()].sort((a, b) => a.day.localeCompare(b.day));
}
