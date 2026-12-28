// The show, in its order. Times are minutes after midnight.
const acts = [
  { title: "Welcome song", minutes: 5 },
  { title: "Kathak solo", minutes: 10 },
  { title: "Hostel skit", minutes: 15 },
  { title: "Band set", minutes: 20 },
  { title: "Thank-you speech", minutes: 5 },
];
const START = 18 * 60 + 30;
const GUEST = 19 * 60;

/** 1145 becomes "7:05 pm". */
function clock(minutes) {
  const hour = Math.floor(minutes / 60);
  const rest = String(minutes % 60).padStart(2, "0");
  return `${hour % 12 || 12}:${rest} ${hour < 12 ? "am" : "pm"}`;
}
