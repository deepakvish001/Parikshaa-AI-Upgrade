import { find, readAll, save, update } from "../data/store.js";

export async function allBookings() {
  const list = await readAll();
  return list.sort((a, b) => a.date.localeCompare(b.date));
}

export async function oneBooking(id) {
  return find(id);
}

export async function changePlates(id, plates) {
  await update(id, { plates });
  return true;
}

export async function addAdvance(id, rupees) {
  const booking = await find(id);
  if (!booking) return null;
  booking.advance += rupees;
  await save(booking);
  return booking.advance;
}

export async function cancel(id) {
  await update(id, { status: "cancelled" });
  return true;
}
