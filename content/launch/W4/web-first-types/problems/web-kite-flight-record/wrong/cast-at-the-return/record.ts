/** The longest flight of a day: who flew it, then for how many minutes. */
export function longest(flights: [string, number][]) {
  let flyer = "Nobody";
  let minutes = 0;
  for (const [name, time] of flights) {
    if (time > minutes) {
      flyer = name;
      minutes = time;
    }
  }
  return [flyer, minutes] as [string, number];
}

/** Minutes as whole hours, then the minutes left over. */
export function split(minutes: number): [number, number] {
  return [Math.floor(minutes / 60), minutes % 60];
}
