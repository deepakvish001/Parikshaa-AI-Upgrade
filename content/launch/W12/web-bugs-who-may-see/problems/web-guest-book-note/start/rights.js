import { findGuest } from "./guests.js";

export async function isOwner(guestId) {
  const guest = await findGuest(guestId);
  return guest?.role === "owner";
}

/** A note is changed by the guest who wrote it, or by the owner of the house. */
export async function mayChange(guestId, note) {
  return note.by === guestId || (await isOwner(guestId));
}
