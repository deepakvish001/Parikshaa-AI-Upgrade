// The page's own "today", so that everyone sees the same calendar.
const today = new Date(2026, 11, 14);

const holidays = [new Date(2026, 11, 25), new Date(2027, 0, 1), new Date(2027, 0, 26), new Date(2027, 1, 16)];

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** False before today, on a Sunday and on a holiday. */
function isOpen(date) {
  return date >= today && date.getDay() !== 0 && !holidays.some((day) => day.getTime() === date.getTime());
}

/** "December 2026" */
function monthName(date) {
  return `${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

/** "Monday, 14 December 2026" */
function inWords(date) {
  return `${WEEKDAYS[date.getDay()]}, ${date.getDate()} ${monthName(date)}`;
}
