import { readFileSync } from "node:fs";
import { join } from "node:path";
import rates from "./rates.json" with { type: "json" };

const freeDays = readFileSync(join(import.meta.dirname, "free-days.txt"), "utf8").trim().split("\n");

export function isFree(date) {
  return freeDays.includes(date);
}

export function rateFor(meal) {
  return rates[meal] === undefined ? rates.dinner : rates[meal];
}
