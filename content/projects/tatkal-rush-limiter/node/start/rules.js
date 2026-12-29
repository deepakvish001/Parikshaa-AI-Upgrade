// Who may do how much. It is finished. The rules live in another office, so asking takes a moment.
import { setTimeout as moment } from "node:timers/promises";

const TRAVELLER = { book: { max: 3, ms: 60_000 }, search: { size: 5, everyMs: 2_000 } };
const AGENT = { book: { max: 1, ms: 120_000 }, search: { size: 8, everyMs: 500 } };

export async function ruleOf(user) {
  await moment(20);
  return user.startsWith("agent-") ? AGENT : TRAVELLER;
}
