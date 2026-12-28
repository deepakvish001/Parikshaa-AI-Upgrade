import type { Parcel } from "./parcels";

/** What the desk says about one parcel. */
export function line(parcel: Parcel): string {
  switch (parcel.kind) {
    case "waiting":
      return `${parcel.name}: shelf ${parcel.shelf}`;
    case "collected":
      return `${parcel.name}: taken by ${parcel.by ?? "the owner"}`;
    case "returned":
      return `${parcel.name}: sent back, ${parcel.reason}`;
  }
}
