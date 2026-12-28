import { readFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";

// The trust's old ledger. It is slow, now and then it is busy, and it counts how often each part is read.
const book = JSON.parse(readFileSync("data/ledger.json", "utf8"));
const readings = { menu: 0, events: 0, gifts: 0 };
let busy = Number(process.env.LEDGER_BUSY ?? 0);

async function read(part) {
  readings[part] += 1;
  await wait(40);
  if (busy > 0) {
    busy -= 1;
    throw new Error("The ledger is busy");
  }
  return book[part];
}

const byDate = (a, b) => a.date.localeCompare(b.date);

export const menu = () => read("menu");
export const eventsOf = async (month) => (await read("events")).filter((event) => event.date.startsWith(month)).sort(byDate);
export const giftsOf = async (donor) => (await read("gifts")).filter((gift) => gift.donor === donor).sort(byDate);

export async function addGift(gift) {
  await wait(40);
  book.gifts.push(gift);
}

export async function addEvent(event) {
  await wait(40);
  book.events.push(event);
}

export const readingsSoFar = () => ({ ...readings });
