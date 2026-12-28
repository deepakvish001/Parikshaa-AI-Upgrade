/** One metre of the blue cotton, in rupees. */
const RATE = 180;

/** What the counter says for two lengths in metres: `5 m, ₹900`. */
export function billText(kurta: number, salwar: number): string {
  const metres = Math.round((kurta + salwar) * 100) / 100;
  const rupees = Math.round(metres * RATE);
  return `${metres} m, ₹${rupees.toLocaleString("en-IN")}`;
}
