import { now } from "./bench.js";
import { send } from "./sms.js";

const SIZE = 10; // a full bucket
const EVERY = 6_000; // milliseconds until one comes back

// Today every batch goes out at once, and the SMS company blocks the clinic.
export async function sendReminders(req, res) {
  const appointments = req.body?.appointments;
  if (!Array.isArray(appointments) || appointments.length === 0) {
    return res.status(400).json({ error: "Send a list of appointments" });
  }

  await send(req.branch, appointments);
  res.status(202).json({ sent: appointments.length, left: SIZE });
}
