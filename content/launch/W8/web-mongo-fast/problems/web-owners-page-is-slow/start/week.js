const DAY = 24 * 60 * 60 * 1000;

/** The seven days that end with this one, by the shop's clock: from the first moment of the first to the end of the last. */
export function weekOf(day) {
  const to = new Date(Date.parse(`${day}T00:00:00+05:30`) + DAY);
  return { from: new Date(to - 7 * DAY), to };
}
