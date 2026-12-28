/** A day as text: "2027-04-12". So `===` finds the same day, and `<` an earlier one. */
export type Day = string;

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

// All in UTC, so the time zone of the guest changes nothing.
const read = (day: Day): Date => new Date(`${day}T00:00:00Z`);
const write = (date: Date): Day => date.toISOString().slice(0, 10);
const place = (day: Day): number => (read(day).getUTCDay() + 6) % 7;

/** addDays("2027-04-30", 1) is "2027-05-01"; a number below 0 goes back. */
export function addDays(day: Day, count: number): Day {
  const date = read(day);
  date.setUTCDate(date.getUTCDate() + count);
  return write(date);
}

/** The Monday of the day's week. */
export const mondayOf = (day: Day): Day => addDays(day, -place(day));

/** The 1st of the day's month; with `months` 1 the 1st of the next month, with -1 of the one before. */
export function firstOfMonth(day: Day, months = 0): Day {
  const date = read(day);
  return write(new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + months, 1)));
}

/** The weeks of the day's month, Monday to Sunday. `null`: a place outside the month. */
export function weeksOf(day: Day): (Day | null)[][] {
  const next = firstOfMonth(day, 1);
  const weeks: (Day | null)[][] = [];
  for (let monday = mondayOf(firstOfMonth(day)); monday < next; monday = addDays(monday, 7)) {
    weeks.push(WEEKDAYS.map((_, i) => addDays(monday, i)).map((d) => (d.slice(0, 7) === day.slice(0, 7) ? d : null)));
  }
  return weeks;
}

/** 12 */
export const dayNumber = (day: Day): number => read(day).getUTCDate();

/** "April 2027" */
export const monthName = (day: Day): string => `${MONTHS[read(day).getUTCMonth()]} ${read(day).getUTCFullYear()}`;

/** "12 April" */
export const shortName = (day: Day): string => `${dayNumber(day)} ${MONTHS[read(day).getUTCMonth()]}`;

/** "Monday, 12 April 2027" */
export const fullName = (day: Day): string => `${WEEKDAYS[place(day)]}, ${dayNumber(day)} ${monthName(day)}`;

/** "12 to 15 April", or "28 April to 3 May" */
export const fromTo = (from: Day, to: Day): string =>
  `${from.slice(0, 7) === to.slice(0, 7) ? dayNumber(from) : shortName(from)} to ${shortName(to)}`;

/** "₹4,500" */
export const rupees = (amount: number): string => `₹${amount.toLocaleString("en-IN")}`;
