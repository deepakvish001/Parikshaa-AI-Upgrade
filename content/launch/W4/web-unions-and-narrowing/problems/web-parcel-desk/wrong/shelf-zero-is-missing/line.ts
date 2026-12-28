import type { Parcel } from "./parcels";

export function line(parcel: Parcel): string {
  if ("shelf" in parcel && parcel.shelf) return `${parcel.name}: shelf ${parcel.shelf}`;
  if ("reason" in parcel) return `${parcel.name}: sent back, ${parcel.reason}`;
  if (parcel.kind === "collected") return `${parcel.name}: taken by ${parcel.by ?? "the owner"}`;
  return `${parcel.name}: no shelf`;
}
