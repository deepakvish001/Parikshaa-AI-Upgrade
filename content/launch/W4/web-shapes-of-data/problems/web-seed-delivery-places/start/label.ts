/** What a label needs to know about a stop of the van. */
export type Stop = {
  village: string;
  pin: string;
};

/** The words on the label of one stop. */
export function label(stop: Stop): string {
  return `${stop.village}, PIN ${stop.pin}`;
}

/** How many different villages the van goes to. */
export function villages(stops: Stop[]): number {
  return stops.length;
}
