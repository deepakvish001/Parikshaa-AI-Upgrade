import type { House, Round } from "./round";

export function readRound(file: unknown): Round {
  if (!Array.isArray(file)) return { ok: false, reason: "This file holds no list." };
  const houses: House[] = file.filter((row) => row && row.litres >= 0 && row.litres <= 20 && row.id !== undefined && row.name && row.note !== undefined);
  return {
    ok: true,
    houses,
    leftOut: file.length - houses.length,
    litres: houses.reduce((sum, house) => sum + house.litres, 0),
  };
}
