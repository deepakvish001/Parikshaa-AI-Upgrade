import { addBooking } from "./bookings.js";
import { daysAfter, isDay } from "./days.js";
import { findRoom } from "./rooms.js";

const isName = (guest) => typeof guest === "string" && guest.trim() !== "";
const isStay = (nights) => Number.isInteger(nights) && nights >= 1 && nights <= 30;
const roomCalled = (name) => new Promise((resolve) => findRoom(name, resolve));

/** Takes one row into the book: null, or why it was refused. */
async function addRow(agent, entry) {
  const { guest, room, from, nights } = entry ?? {};
  if (!isName(guest)) return "No guest name";
  if (!isStay(nights)) return "The nights are not right";
  if (!isDay(from)) return "The date is not right";
  const found = await roomCalled(room);
  if (found === undefined) return "No such room";
  const until = daysAfter(from, nights);
  addBooking({ guest: guest.trim(), room: found.name, from, until, price: found.price * nights, agent });
  return null;
}

/** Takes an agent's rows into the book, and tells which of them were refused and why. */
export async function addList(agent, rows) {
  const answers = await Promise.all(rows.map((entry) => addRow(agent, entry)));
  const refused = answers.flatMap((why, i) => (why === null ? [] : [{ row: i + 1, why }]));
  return { added: rows.length - refused.length, refused };
}
