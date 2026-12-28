import { randomUUID } from "node:crypto";

// Kept in memory for this exercise. (How to keep a pin safely is another chapter.)
const PATIENTS = [
  { phone: "+91 90000 00012", pin: "2718", name: "Kavita Joshi" },
  { phone: "+91 90000 00034", pin: "3141", name: "Ramesh Yadav" },
];
const VISITS = [
  { id: "a1", phone: "+91 90000 00012", doctor: "Dr Meera Nair", at: "12 January, 10:20", status: "booked" },
  { id: "a2", phone: "+91 90000 00034", doctor: "Dr Meera Nair", at: "12 January, 11:40", status: "booked" },
  { id: "a3", phone: "+91 90000 00012", doctor: "Dr Imran Shaikh", at: "14 January, 17:00", status: "booked" },
];
const sessions = new Map(); // session id -> a patient, or "reception"

function begin(who) {
  const id = randomUUID();
  sessions.set(id, who);
  return id;
}

// Both give a new session id, or null when the pin is wrong.
export function signIn(phone, pin) {
  const patient = PATIENTS.find((p) => p.phone === phone && p.pin === pin);
  return patient ? begin(patient) : null;
}
export const deskSignIn = (pin) => (pin === process.env.DESK_PIN ? begin("reception") : null);

export const whoIs = (sessionId) => sessions.get(sessionId);
export const endSession = (sessionId) => sessions.delete(sessionId);

export const allVisits = () => VISITS;
export const visitsOf = (patient) => VISITS.filter((v) => v.phone === patient.phone);
export const setStatus = (id, status) => {
  const visit = VISITS.find((v) => v.id === id);
  if (visit) visit.status = status;
};
