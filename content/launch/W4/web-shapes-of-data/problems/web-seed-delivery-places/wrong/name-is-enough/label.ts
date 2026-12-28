export type Place = {
  village: string;
  pin: string;
};

/** What a label needs to know about a stop of the van. */
export type Stop = {
  place: Place;
};

/** The words on the label of one stop. */
export function label(stop: Stop): string {
  return `${stop.place.village}, PIN ${stop.place.pin}`;
}

/** How many different villages the van goes to. */
export function villages(stops: Stop[]): number {
  return new Set(stops.map((stop) => stop.place.village)).size;
}
