import { addBooking } from "./bookings.js";
import { daysAfter } from "./days.js";
import { findRoom } from "./rooms.js";

const isName = (guest) => typeof guest === "string" && guest.trim() !== "";
const isStay = (nights) => Number.isInteger(nights) && nights >= 1 && nights <= 30;

/** Takes an agent's rows into the book, and tells which of them were refused and why. */
export function addList(agent, rows, finish) {
  const refused = [];
  let added = 0;
  let done = 0;
  const next = () => {
    done += 1;
    if (done === rows.length) finish({ added, refused: refused.sort((a, b) => a.row - b.row) });
  };

  if (rows.length === 0) return finish({ added, refused });
  rows.forEach((entry, i) => {
    const row = i + 1;
    try {
      const { guest, room, from, nights } = entry ?? {};
      if (!isName(guest)) {
        refused.push({ row, why: "No guest name" });
        return next();
      }
      if (!isStay(nights)) {
        refused.push({ row, why: "The nights are not right" });
        return next();
      }
      findRoom(room, (found) => {
        if (found === undefined) {
          refused.push({ row, why: "No such room" });
          return next();
        }
        const until = daysAfter(from, nights);
        addBooking({ guest: guest.trim(), room: found.name, from, until, price: found.price * nights, agent });
        added += 1;
        next();
      });
    } catch {
      refused.push({ row, why: "The date is not right" });
      next();
    }
  });
}
