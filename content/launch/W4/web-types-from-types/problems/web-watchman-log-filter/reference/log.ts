import type { Entry, Vehicle } from "./data";

export type FilterKind = Exclude<Entry["kind"], "note">;
export const kinds: readonly FilterKind[] = ["visitor", "delivery", "vehicle"];

/** The entries of one kind, in their order, each with the fields of that kind. */
export function ofKind<K extends FilterKind>(entries: readonly Entry[], kind: K): Extract<Entry, { kind: K }>[] {
  return entries.filter((entry): entry is Extract<Entry, { kind: K }> => entry.kind === kind);
}

export type GatedVehicle = Vehicle & { gate: NonNullable<Vehicle["gate"]> };

/** The vehicles whose gate is written down; gate 0 is a gate. */
export function gateKnown(vehicles: readonly Vehicle[]): GatedVehicle[] {
  return vehicles.filter((vehicle): vehicle is GatedVehicle => vehicle.gate !== undefined && vehicle.gate !== null);
}
