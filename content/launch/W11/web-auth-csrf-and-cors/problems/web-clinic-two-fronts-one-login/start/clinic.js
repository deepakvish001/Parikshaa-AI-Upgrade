import { randomUUID } from "node:crypto";

// Kept in memory for this exercise. (How to keep a pin safely is another chapter.)
const PEOPLE = [
  { phone: "+91 90000 00012", pin: "2718", name: "Kavita Joshi", list: [{ at: "2027-01-12T10:20", with: "Dr Meera Nair" }] },
  { phone: "+91 90000 00056", pin: "1618", name: "Dr Meera Nair", list: [{ at: "2027-01-12T10:20", with: "Kavita Joshi" }, { at: "2027-01-12T11:40", with: "Ramesh Yadav" }] },
];
const sessions = new Map(); // session id -> person

export function signIn(phone, pin) {
  const person = PEOPLE.find((p) => p.phone === phone && p.pin === pin);
  if (!person) return null;
  const id = randomUUID();
  sessions.set(id, person);
  return id;
}
export const whoIs = (sessionId) => sessions.get(sessionId);

// Both are kept in English and in Hindi.
export const HOURS = {
  en: { open: "Monday to Saturday, 9:00 to 19:00" },
  hi: { open: "Somvaar se shanivaar, 9:00 se 19:00" },
};
export const TODAY = {
  en: [{ doctor: "Dr Meera Nair", for: "Children" }, { doctor: "Dr Imran Shaikh", for: "Skin" }],
  hi: [{ doctor: "Dr Meera Nair", for: "Bachche" }, { doctor: "Dr Imran Shaikh", for: "Twacha" }],
};
