// Stands in for the SMS company. What it would send is kept here, and GET /ops/outbox shows it in our test room.
export const outbox = [];

export function sendLink(to, token) {
  const text = `Annapurna Gas, Satna: choose a new pin at /signin?link=${token} (good for 30 minutes)`;
  outbox.push({ to, token, text });
}
