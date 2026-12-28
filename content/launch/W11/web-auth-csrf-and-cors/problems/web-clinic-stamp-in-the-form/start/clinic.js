// Kept in memory for this exercise. (How to keep a pin safely is another chapter.)
const PATIENTS = [
  { name: "Kavita Joshi", phone: "+91 90000 00012", pin: "2718", notes: [] },
  { name: "Ramesh Yadav", phone: "+91 90000 00034", pin: "3141", notes: [] },
];

export const findPatient = (phone, pin) => PATIENTS.find((p) => p.phone === phone && p.pin === pin);
