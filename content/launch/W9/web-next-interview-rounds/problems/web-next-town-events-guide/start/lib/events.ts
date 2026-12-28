export interface Ward {
  slug: string;
  name: string;
}

export interface TownEvent {
  slug: string;
  title: string;
  /** The day, as "2027-01-14". */
  date: string;
  /** When it begins, by the 24 hour clock: "07:30". */
  time: string;
  /** The slug of its ward. */
  ward: string;
  place: string;
  about: string;
}

export const wards: Ward[] = [
  { slug: "ghat", name: "Ghat" },
  { slug: "station-road", name: "Station Road" },
  { slug: "mill-colony", name: "Mill Colony" },
  { slug: "old-bazaar", name: "Old Bazaar" },
  { slug: "tekdi", name: "Tekdi" },
];

const events: TownEvent[] = [
  { slug: "kabaddi-final", title: "Kabaddi final of the wards", date: "2027-01-17", time: "16:00", ward: "mill-colony", place: "Mill ground", about: "Ghat meets Mill Colony for the third year in a row. Entry is free, and the first 200 people get a seat in the shade." },
  { slug: "boat-lamps", title: "Lamps on the river", date: "2027-01-14", time: "18:30", ward: "ghat", place: "Boat stand", about: "Bring a leaf lamp or buy one at the boat stand. The boats leave when it is dark." },
  { slug: "old-coins", title: "Old coins & letters", date: "2027-01-16", time: "11:00", ward: "old-bazaar", place: "Reading room", about: "Families of the bazaar show coins, stamps and letters from their cupboards. You may bring yours." },
  { slug: "kite-morning", title: "Kite morning on the steps", date: "2027-01-14", time: "07:30", ward: "ghat", place: "Long steps", about: "Paper kites only, with cotton thread. Children under ten fly from the lower steps." },
  { slug: "stall-cooking", title: "Cooking with the stall owners", date: "2027-01-16", time: "17:30", ward: "station-road", place: "Platform canteen", about: "Three stall owners show one dish each. Bring a plate and a spoon." },
  { slug: "blood-pressure-camp", title: "Free blood pressure camp", date: "2027-01-16", time: "09:00", ward: "mill-colony", place: "Gate 3 hall", about: "Two nurses from the town clinic check anyone who comes. No papers are needed." },
  { slug: "tabla-evening", title: "An evening of tabla", date: "2027-01-23", time: "19:00", ward: "old-bazaar", place: "Clock house yard", about: "Four students play with their teacher. Mats are laid out, chairs are kept for older people." },
  { slug: "steps-cleaning", title: "Cleaning the long steps", date: "2027-01-17", time: "06:30", ward: "ghat", place: "Long steps", about: "Gloves and sacks are given at the boat stand. Tea and poha come at eight." },
  { slug: "second-hand-books", title: "Second hand book table", date: "2027-01-16", time: "10:30", ward: "old-bazaar", place: "Reading room", about: "Leave a book and take a book. What stays on the table goes to the school." },
];

/** All events, in the order in which people handed them in at the desk. */
export async function getEvents(): Promise<TownEvent[]> {
  return [...events];
}

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** dayLabel("2027-01-14") is "Thursday 14 January 2027". */
export function dayLabel(date: string): string {
  const day = new Date(`${date}T00:00:00Z`);
  return `${days[day.getUTCDay()]} ${day.getUTCDate()} ${months[day.getUTCMonth()]} ${day.getUTCFullYear()}`;
}
