// The clinic's register. Every function answers with a promise, as a database does.
const patients = [];
const bookings = [];

/** Adds a patient and gives them the next number: 1, 2, 3… Returns the patient with the `id`. */
export async function addPatient(fields) {
  const patient = { id: patients.length + 1, ...fields };
  patients.push(patient);
  return { ...patient };
}

/** The patient with this number, or null. */
export async function patientById(id) {
  const found = patients.find((p) => p.id === id);
  return found ? { ...found } : null;
}

/** The patient whose field `token` is this value, or null. */
export async function patientByToken(token) {
  const found = patients.find((p) => p.token === token);
  return found ? { ...found } : null;
}

/** Changes some fields of a patient: updatePatient(1, { confirmed: true }). */
export async function updatePatient(id, changes) {
  const found = patients.find((p) => p.id === id);
  if (found) Object.assign(found, changes);
}

export async function addBooking(booking) {
  bookings.push(booking);
  return booking;
}
