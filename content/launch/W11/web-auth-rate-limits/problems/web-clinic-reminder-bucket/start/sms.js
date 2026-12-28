import { setTimeout as wait } from "node:timers/promises";

/** What has been sent, the newest last. */
export const outbox = [];

/** Hands one reminder for each appointment to the SMS company. That takes a moment. */
export async function send(branch, appointments) {
  await wait(20);
  for (const appointment of appointments) outbox.push({ branch, appointment });
}
