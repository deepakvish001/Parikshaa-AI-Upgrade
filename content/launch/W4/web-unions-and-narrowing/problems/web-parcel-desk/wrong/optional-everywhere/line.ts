import type { Parcel } from "./parcels";

export function line(parcel: Parcel): string {
  const p = parcel as { name: string; shelf?: number; by?: string; reason?: string };
  if (p.shelf !== undefined) return `${p.name}: shelf ${p.shelf}`;
  if (p.reason !== undefined) return `${p.name}: sent back, ${p.reason}`;
  return `${p.name}: taken by ${p.by ?? "the owner"}`;
}
