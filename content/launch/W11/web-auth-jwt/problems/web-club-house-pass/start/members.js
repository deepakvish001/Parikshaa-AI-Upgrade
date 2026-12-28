import { makeHash, sameAs } from "./hash.js";

// The passwords stand here so that you can log in and try things. A real server's list holds the hashes alone.
const members = [
  { id: "m1", name: "Ritika", flat: "B-204", phone: "00000 20417", hash: await makeHash("two swans near the pump") },
  { id: "m2", name: "Thoiba", flat: "A-006", phone: "00000 31190", hash: await makeHash("yellow bus in the fog") },
  { id: "m3", name: "Shabnam", flat: "D-512", phone: "00000 45582", hash: await makeHash("hot jalebi after school") },
];
const bookings = [
  { hall: "Badminton", slot: "Mon 07:00", by: "m1" },
  { hall: "Party hall", slot: "Sat 18:30", by: "m2" },
  { hall: "Badminton", slot: "Thu 07:00", by: "m1" },
];
const standIn = await makeHash("nobody lives in this flat");

/** The member whose flat and password these are, as { id, name, flat, phone }, or null. */
export async function checkPassword(flat, password) {
  const found = members.find((one) => one.flat === flat);
  const right = await sameAs(typeof password === "string" ? password : "", found?.hash ?? standIn);
  if (!found || !right) return null;
  const { hash, ...member } = found;
  return member;
}

export const bookingsOf = (id) => bookings.filter((one) => one.by === id).map(({ hall, slot }) => ({ hall, slot }));
