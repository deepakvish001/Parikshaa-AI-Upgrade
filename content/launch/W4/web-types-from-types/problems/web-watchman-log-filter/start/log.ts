import type { Entry, Vehicle } from "./data";

// Typed by hand when a visitor was still called a guest.
export type FilterKind = "guest" | "delivery" | "vehicle";
export const kinds: readonly FilterKind[] = ["guest", "delivery", "vehicle"];

export function ofKind(entries: readonly Entry[], kind: FilterKind): Entry[] {
  return entries.filter((entry) => entry.kind === kind);
}

export type GatedVehicle = Vehicle;

export function gateKnown(vehicles: readonly Vehicle[]): GatedVehicle[] {
  return vehicles.filter((vehicle) => vehicle.gate);
}
