import { activity, bus } from "./day.js";

const SHOWN = 20;
const KEPT = 50;
const clock = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });

function note(text) {
  activity.push({ at: clock.format(new Date()), text });
}

bus.on("given", (token) => note(`Token ${token.no} was given to ${token.name}`));
bus.on("ready", (token) => note(`Token ${token.no} is ready`));
bus.on("collected", (token) => note(`Token ${token.no} was collected`));

export function latest() {
  return activity.slice(-KEPT).slice(-SHOWN).reverse();
}
