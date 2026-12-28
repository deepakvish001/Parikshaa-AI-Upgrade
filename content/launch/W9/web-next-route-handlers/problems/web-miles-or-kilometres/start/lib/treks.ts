export type Unit = "km" | "mi";

export const TREKS = [
  { name: "Chandni Pass", km: 18 },
  { name: "Moonal Ridge", km: 9 },
];

export const inUnit = (km: number, unit: Unit): string => (unit === "km" ? `${km} km` : `${(km * 0.621371).toFixed(1)} mi`);
