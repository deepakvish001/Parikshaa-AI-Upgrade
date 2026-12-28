const SLOTS = [
  { doctor: "Dr. Kavita Rao", day: "2027-01-12", time: "09:30" },
  { doctor: "Dr. Kavita Rao", day: "2027-01-12", time: "11:00" },
  { doctor: "Dr. Imran Sheikh", day: "2027-01-12", time: "17:15" },
  { doctor: "Dr. Imran Sheikh", day: "2027-01-13", time: "18:00" },
];

export const freeSlots = (day) => SLOTS.filter((slot) => day === undefined || slot.day === day);
