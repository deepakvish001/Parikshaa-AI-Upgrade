import { readFileSync } from "node:fs";

const book = JSON.parse(readFileSync("stays.json", "utf8"));

export const allRooms = () => book.rooms;
export const allStays = () => book.stays;
export const findStay = (id) => book.stays.find((stay) => String(stay.id) === id);
export const rateOf = (stay) => book.rooms.find((room) => room.name === stay.room).rate;

const DAY = /^\d{4}-\d{2}-\d{2}$/;
const HOUR = /^([01]?\d|2[0-3]):[0-5]\d$/;

// Writes down that a guest has left. Answers why not, if it cannot.
export function checkOut(stay, { out, leftAt }) {
  if (stay.leftAt !== null) return { status: 409, error: "This guest has left already" };
  if (!DAY.test(out) || out < stay.in) return { status: 400, error: "On which day did the guest leave?" };
  if (!HOUR.test(leftAt)) return { status: 400, error: "At what time did the guest leave?" };
  stay.out = out;
  stay.leftAt = leftAt;
}
