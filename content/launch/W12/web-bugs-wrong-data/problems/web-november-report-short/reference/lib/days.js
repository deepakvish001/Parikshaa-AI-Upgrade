export function isDay(text) {
  return /^\d{4}-\d{2}-\d{2}$/.test(text) && !Number.isNaN(Date.parse(text));
}

const INDIA = 5.5 * 60 * 60 * 1000;

// The day on the calendar in Nashik, whatever the clock of the server says.
export function dayOf(moment) {
  return new Date(moment.getTime() + INDIA).toISOString().slice(0, 10);
}
