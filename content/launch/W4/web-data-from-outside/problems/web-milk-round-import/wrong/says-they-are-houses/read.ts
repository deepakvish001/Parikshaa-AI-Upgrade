import type { House, Round } from "./round";

export function readRound(file: unknown): Round {
  if (!Array.isArray(file)) return { ok: false, reason: "This file holds no list." };
  const houses = file.filter((row) => row !== null && typeof row.litres === "number") as House[];
  return {
    ok: true,
    houses,
    leftOut: file.length - houses.length,
    litres: houses.reduce((sum, house) => sum + house.litres, 0),
  };
}
