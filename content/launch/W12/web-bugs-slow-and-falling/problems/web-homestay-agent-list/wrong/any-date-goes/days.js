/** The day so many days after another: ("2026-10-30", 3) is "2026-11-02". */
export function daysAfter(day, count) {
  const date = new Date(`${day}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + count);
  return date.toISOString().slice(0, 10);
}

/** Whether it is a day the program can read. */
export function isDay(text) {
  return !Number.isNaN(Date.parse(`${text}T00:00:00Z`));
}
