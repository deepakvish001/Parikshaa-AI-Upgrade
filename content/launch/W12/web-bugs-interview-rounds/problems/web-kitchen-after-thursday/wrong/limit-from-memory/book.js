import { readFileSync } from "node:fs";

const sittings = JSON.parse(readFileSync("sittings.json", "utf8"));

// A larger group must phone the office first.
const GROUP_LIMIT = 25;

const platesLeft = ({ plates, bookings }) => bookings.reduce((left, booking) => left - booking.people, plates);

export const findSitting = (id) => sittings.find((sitting) => sitting.id === id);

export function summaries() {
  return sittings.map((sitting) => ({
    id: sitting.id,
    name: sitting.name,
    plates: sitting.plates,
    left: platesLeft(sitting),
    groupLimit: GROUP_LIMIT,
  }));
}

const refuse = (status, error) => ({ status, error });

export function addBooking(sitting, { name, people }) {
  if (typeof name !== "string" || name.trim() === "") return refuse(400, "Who is coming?");
  if (!Number.isInteger(people) || people < 1) return refuse(400, "How many are coming?");
  if (people >= GROUP_LIMIT) return refuse(422, `A group is ${GROUP_LIMIT} people at most. Please phone the office.`);
  if (people > platesLeft(sitting)) return refuse(409, `Only ${platesLeft(sitting)} plates are left`);

  const booking = { token: sitting.bookings.length + 1, name: name.trim(), people, called: false };
  sitting.bookings.push(booking);
  return { status: 201, booking };
}
