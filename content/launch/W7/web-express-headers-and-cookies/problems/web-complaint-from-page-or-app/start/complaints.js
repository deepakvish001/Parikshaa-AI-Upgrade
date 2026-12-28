// The complaint box: numbers go 1, 2, 3…
const box = [];

// Keeps a complaint and gives it back with its number: { id, bus, text }.
export function addComplaint({ bus, text }) {
  const complaint = { id: box.length + 1, bus, text };
  box.push(complaint);
  return complaint;
}

// By its number, as text or as a number. No such complaint: undefined.
export function findComplaint(id) {
  return box.find((complaint) => String(complaint.id) === String(id));
}
