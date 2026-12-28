import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

const hashOf = (pin, salt) => scryptSync(String(pin), salt, 32);

// The people of our test room with their pins. Only the hash of a pin is kept.
const people = [
  { id: "d-1", name: "Mr Kulkarni", role: "donor", phone: "9822041001", pan: "AAAPK0001A", pin: "2714" },
  { id: "d-2", name: "Mrs Deshpande", role: "donor", phone: "9822041002", pan: "AAAPD0002A", pin: "6085" },
  { id: "d-3", name: "Mr Fernandes", role: "donor", phone: "9822041003", pan: "AAAPF0003A", pin: "3391" },
  { id: "o-1", name: "Mr Jadhav", role: "clerk", phone: "9822041000", pan: "AAAPJ0004A", pin: "8820" },
].map(({ pin, ...person }) => {
  const salt = randomBytes(16);
  return { ...person, salt, hash: hashOf(pin, salt) };
});
const sessions = new Map();

export const findByPhone = (phone) => people.find((person) => person.phone === phone);

export function openSession(phone, pin) {
  const person = findByPhone(phone);
  if (person === undefined || !timingSafeEqual(hashOf(pin, person.salt), person.hash)) return null;
  const sid = randomBytes(16).toString("hex");
  sessions.set(sid, person);
  return { sid, person };
}

export const whoIs = (sid) => sessions.get(sid);

export function closeSession(sid) {
  sessions.delete(sid);
}
