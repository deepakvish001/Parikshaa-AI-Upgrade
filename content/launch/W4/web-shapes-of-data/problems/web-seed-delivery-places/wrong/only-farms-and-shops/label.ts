import type { Farm, Shop } from "./places";

export type Stop = Farm | Shop;

export function label(stop: Stop): string {
  return `${stop.place.village}, PIN ${stop.place.pin}`;
}

export function villages(stops: Stop[]): number {
  return new Set(stops.map((stop) => label(stop))).size;
}
