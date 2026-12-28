// Money is kept in whole paise. People type rupees: "750", "750.5" or "750.50".
const RUPEES = /^\d+(\.\d{1,2})?$/;

export const isRupees = (text) => typeof text === "string" && RUPEES.test(text);

export function toPaise(rupees) {
  return Math.round(Number(rupees) * 100);
}
