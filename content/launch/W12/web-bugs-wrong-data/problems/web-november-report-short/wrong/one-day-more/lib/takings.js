import { dayOf } from "./days.js";

// One line for each day with a booking: how many, and the rupees together.
export function takings(bookings, from, to) {
  const first = new Date(from);
  const last = new Date(to);
  last.setDate(last.getDate() + 1);
  const days = new Map();
  for (const booking of bookings) {
    const start = new Date(booking.start);
    if (start < first || start >= last) continue;
    const day = dayOf(start);
    const line = days.get(day) ?? { day, bookings: 0, rupees: 0 };
    line.bookings += 1;
    line.rupees += booking.rupees;
    days.set(day, line);
  }
  return [...days.values()].sort((a, b) => a.day.localeCompare(b.day));
}
