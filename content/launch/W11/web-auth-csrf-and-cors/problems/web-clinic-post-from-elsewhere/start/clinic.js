import { randomUUID } from "node:crypto";

// Kept in memory for this exercise. (How to keep a pin safely is another chapter.)
const PATIENTS = [
  { name: "Kavita Joshi", phone: "+91 90000 00012", pin: "2718", appToken: "app-of-kavita-example" },
  { name: "Ramesh Yadav", phone: "+91 90000 00034", pin: "3141", appToken: "app-of-ramesh-example" },
];
const VISITS = [
  { id: "a1", of: "Kavita Joshi", at: "2027-01-12T10:20", status: "booked" },
  { id: "a2", of: "Ramesh Yadav", at: "2027-01-12T11:40", status: "booked" },
  { id: "a3", of: "Kavita Joshi", at: "2027-01-14T17:00", status: "booked" },
];
const sessions = new Map(); // session id -> patient

export function signIn(phone, pin) {
  const patient = PATIENTS.find((p) => p.phone === phone && p.pin === pin);
  if (!patient) return null;
  const id = randomUUID();
  sessions.set(id, patient);
  return id;
}

// The mobile app sends its own token. Pages in a browser send the cookie "sid".
export function patientOf(req) {
  const byApp = PATIENTS.find((p) => req.get("Authorization") === `Bearer ${p.appToken}`);
  return byApp ?? sessions.get(req.cookies.sid);
}

export const visitsOf = (patient) => VISITS.filter((v) => v.of === patient.name);
