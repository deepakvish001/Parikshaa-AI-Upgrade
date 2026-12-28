import type { House, Round } from "./round";

/** Looks at one row of any shape and says whether it is a house. */
function isHouse(row: unknown): row is House {
  return (
    typeof row === "object" &&
    row !== null &&
    "id" in row &&
    typeof row.id === "number" &&
    "name" in row &&
    typeof row.name === "string" &&
    "litres" in row &&
    typeof row.litres === "number" &&
    row.litres >= 0 &&
    row.litres <= 20 &&
    "note" in row &&
    typeof row.note === "string"
  );
}

/** Reads what a file holds: the good houses, how many rows were left out, and the litres. */
export function readRound(file: unknown): Round {
  if (!Array.isArray(file)) return { ok: false, reason: "This file holds no list." };
  // Array.isArray gives any[], so take the rows back to unknown.
  const rows: unknown[] = file;
  if (!rows.every(isHouse)) return { ok: false, reason: "This file holds no list." };
  const houses = rows.filter(isHouse);
  return {
    ok: true,
    houses,
    leftOut: rows.length - houses.length,
    litres: houses.reduce((sum, house) => sum + house.litres, 0),
  };
}
