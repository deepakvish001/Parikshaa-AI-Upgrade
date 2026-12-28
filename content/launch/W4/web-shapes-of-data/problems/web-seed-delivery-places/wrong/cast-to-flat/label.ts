export type Stop = { place: { village: string; pin: string } };
type Flat = { village: string; pin: string };

export function label(stop: Stop): string {
  const place = stop as unknown as Flat;
  return `${place.village}, PIN ${place.pin}`;
}

export function villages(stops: Stop[]): number {
  return new Set(stops.map((stop) => `${stop.place.village} ${stop.place.pin}`)).size;
}
