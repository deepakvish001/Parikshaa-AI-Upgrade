import { now } from "./bench.js";
import { send } from "./sms.js";

const SIZE = 10; // a full bucket
const EVERY = 6_000; // milliseconds until one comes back

// branch -> { left, since }: what was in the bucket at the moment `since`.
const buckets = new Map();

/** The branch's bucket as it is now, with all that has come back since the last look. */
function bucketOf(branch, time) {
  const bucket = buckets.get(branch) ?? { left: SIZE, since: time };
  buckets.set(branch, bucket);

  const back = Math.floor((time - bucket.since) / EVERY);
  bucket.left = Math.min(SIZE, bucket.left + back);
  // Go on only by whole steps: the rest of the time still counts. A full bucket gains nothing.
  bucket.since = bucket.left === SIZE ? time : bucket.since + back * EVERY;
  return bucket;
}

export async function sendReminders(req, res) {
  const appointments = req.body?.appointments;
  if (!Array.isArray(appointments) || appointments.length === 0) {
    return res.status(400).json({ error: "Send a list of appointments" });
  }
  const wanted = appointments.length;
  if (wanted > SIZE) return res.status(400).json({ error: `At most ${SIZE} reminders in one batch` });

  const time = now();
  const bucket = bucketOf(req.branch, time);
  if (bucket.left < wanted) {
    const wait = (wanted - bucket.left) * EVERY - (time - bucket.since);
    res.set("Retry-After", String(Math.ceil(wait / 1000)));
    return res.status(429).json({ error: "Too many reminders. Please wait a little.", left: bucket.left });
  }

  // Take first, then send: nobody may look into the bucket in between.
  bucket.left -= wanted;
  const { left } = bucket;
  await send(req.branch, appointments);
  res.status(202).json({ sent: wanted, left });
}
