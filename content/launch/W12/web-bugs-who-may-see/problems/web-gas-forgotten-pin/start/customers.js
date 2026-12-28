import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

const customers = new Map();

const deliveries = [
  { consumer: "ST-20418", date: "2026-08-11", cylinders: 1, paid: 903 },
  { consumer: "ST-20418", date: "2026-09-14", cylinders: 1, paid: 903 },
  { consumer: "ST-20418", date: "2026-09-29", cylinders: 2, paid: 1806 },
  { consumer: "ST-20733", date: "2026-08-20", cylinders: 1, paid: 903 },
  { consumer: "ST-20733", date: "2026-09-22", cylinders: 1, paid: 903 },
  { consumer: "ST-21056", date: "2026-09-03", cylinders: 1, paid: 903 },
];

export const findCustomer = (consumer) => customers.get(consumer);

export function pinIs(consumer, pin) {
  const customer = customers.get(consumer);
  if (customer === undefined) return false;
  return timingSafeEqual(scryptSync(String(pin), customer.salt, 32), customer.hash);
}

export function setPin(consumer, pin) {
  const customer = customers.get(consumer);
  customer.salt = randomBytes(16);
  customer.hash = scryptSync(pin, customer.salt, 32);
}

// The customers of our test room with their first pins. Only the hash of a pin is kept.
for (const [consumer, name, phone, pin] of [
  ["ST-20418", "Ramadhar Shukla", "98260 11418", "4186"],
  ["ST-20733", "Nasreen Siddiqui", "98260 11733", "7302"],
  ["ST-21056", "Kamla Bai Kol", "98260 12056", "5519"],
]) {
  customers.set(consumer, { consumer, name, phone });
  setPin(consumer, pin);
}

/** Of one month ("2026-09"), or all when no month is asked for; the newest first. */
export function deliveriesOf(consumer, month = "") {
  return deliveries
    .filter((d) => d.consumer === consumer && d.date.startsWith(month))
    .map(({ date, cylinders, paid }) => ({ date, cylinders, paid }))
    .sort((a, b) => b.date.localeCompare(a.date));
}
