import { find, readAll, save } from "../data/store.js";

export async function allBookings() {
  const list = await readAll();
  return list.sort((a, b) => a.date.localeCompare(b.date));
}

export async function oneBooking(id) {
  return find(id);
}

export async function changePlates(id, plates) {
  const booking = await find(id);
  if (!booking) return false;
  booking.plates = plates;
  await save(booking);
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
  const booking = await find(id);
  if (!booking) return false;
  booking.status = "cancelled";
  await save(booking);
  return true;
}
