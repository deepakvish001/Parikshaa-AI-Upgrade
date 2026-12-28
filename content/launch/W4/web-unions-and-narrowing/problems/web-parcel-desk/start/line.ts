import type { Parcel } from "./parcels";

/** What the desk says about one parcel. */
export function line(parcel: Parcel): string {
  // Not every parcel has a shelf.
  return `${parcel.name}: shelf ${parcel.shelf}`;
}
