export function isDay(text) {
  return /^\d{4}-\d{2}-\d{2}$/.test(text) && !Number.isNaN(Date.parse(text));
}

export function dayOf(moment) {
  return moment.toISOString().slice(0, 10);
}
