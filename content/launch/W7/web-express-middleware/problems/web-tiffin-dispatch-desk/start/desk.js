// The dispatch desk: notes from customers to the riders, and the rounds the riders drive.
export const notes = [];
const rounds = [];

const roles = new Map([
  [process.env.DISPATCH_KEY, "dispatcher"],
  [process.env.RIDER_KEY, "rider"],
]);

// "dispatcher", "rider", or undefined when nobody has this key.
export const roleOf = (key) => roles.get(key);

export function addNote(building, text) {
  const note = { id: notes.length + 1, building, text };
  notes.push(note);
  return note;
}

export function addRound(rider, stops) {
  const round = { id: rounds.length + 1, rider, stops };
  rounds.push(round);
  return round;
}
