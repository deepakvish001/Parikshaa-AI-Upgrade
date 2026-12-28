// Stands in for the SMS company: it takes every message and keeps a copy to show in /ops/messages.
export const taken = [];

export function sendSms(to, text) {
  taken.push({ to, text });
}
