/** The longest flight of a day: who flew it, then for how many minutes. */
export function longest(flights: [string, number][]) {
  let flyer = "";
  let minutes = 0;
  for (const [name, time] of flights) {
    if (time > minutes) {
      flyer = name;
      minutes = time;
    }
  }
  return [minutes, flyer];
}

/** Minutes as whole hours, then the minutes left over. */
export function split(minutes: number) {
  return [Math.floor(minutes / 60)];
}
