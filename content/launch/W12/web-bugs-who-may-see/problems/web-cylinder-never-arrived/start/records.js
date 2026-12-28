import { readFileSync } from "node:fs";

const all = JSON.parse(readFileSync("data/bookings.json", "utf8"));

export const vans = ["Van 1", "Van 2"];
export const stock = { full: 46 };

export const allBookings = () => all;
export const findBooking = (id) => all.find((b) => String(b.id) === id);

/** What the page is sent of a booking; its history is asked for on its own. */
export function shown({ history, ...booking }) {
  return booking;
}

export function note(booking, person, what) {
  booking.history.push({ at: new Date().toISOString(), by: person.number, what });
}

export function addBooking(person) {
  const booking = {
    id: Math.max(...all.map((b) => b.id)) + 1,
    customer: person.number,
    name: person.name,
    address: person.address,
    bookedOn: new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" }),
    status: "booked",
    van: null,
    history: [],
  };
  note(booking, person, "booked");
  all.push(booking);
  return booking;
}
