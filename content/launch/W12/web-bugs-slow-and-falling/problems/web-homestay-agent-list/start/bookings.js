import { readFileSync, writeFileSync } from "node:fs";

const FILE = "data/bookings.json";
const bookings = JSON.parse(readFileSync(FILE, "utf8"));

/** The first to come stands first. */
export const allBookings = () => [...bookings].sort((a, b) => a.from.localeCompare(b.from));

export function addBooking(booking) {
  bookings.push(booking);
  writeFileSync(FILE, JSON.stringify(bookings, null, 2));
}
