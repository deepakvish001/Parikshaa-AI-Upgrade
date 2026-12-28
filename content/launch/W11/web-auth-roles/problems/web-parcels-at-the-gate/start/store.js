import { readFileSync } from "node:fs";

// The parcels that the watchman has written down at the gate.
const list = JSON.parse(readFileSync("parcels.json", "utf8"));

export const allParcels = () => list;

/** The parcel with this id, or undefined. The id may be a text, as it comes from the address. */
export const findParcel = (id) => list.find((parcel) => String(parcel.id) === String(id));

export function markCollected(parcel) {
  parcel.collected = true;
}
