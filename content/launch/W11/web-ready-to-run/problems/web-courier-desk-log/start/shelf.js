import { randomUUID } from "node:crypto";
import { setTimeout as wait } from "node:timers/promises";

// The staff and the shelf of the desk. Each function is handed a `log` with info, warn and error,
// and calls it as log.info(message, fields).
const staff = { Farida: "kite-and-string", Joseph: "seven-tamarinds" };
const shifts = new Map();
const parcels = [];

/** Gives a token, or null when the name or the password is wrong. */
export async function openShift({ name, password }, log) {
  log.info("login tried", { name, password });
  await wait(10);
  if (typeof name !== "string" || !Object.hasOwn(staff, name) || staff[name] !== password) return null;
  const token = randomUUID();
  shifts.set(token, name);
  log.info("shift opened", { shift: { name, token } });
  return token;
}

/** The name of whoever holds this token, or undefined. */
export const whoHas = (token) => shifts.get(token);

/** Weighs a parcel and puts it on the shelf. */
export async function shelve({ to, grams }, log) {
  log.info("parcel weighed", { to, grams });
  await wait(30);
  if (grams > 30_000) throw new Error("the shelf broke");
  const parcel = { id: `P-${parcels.length + 1}`, to, grams };
  parcels.push(parcel);
  log.info("parcel shelved", { to, parcel: parcel.id });
  return parcel;
}

export const findParcel = (id) => parcels.find((parcel) => parcel.id === id);
