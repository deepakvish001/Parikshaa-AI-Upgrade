/** What the board says beside one fruit. */
export function rateText(price: number | string): string {
  const rupees = Number(price);
  if (Number.isNaN(rupees)) return String(price);
  return `₹${rupees} a kg, ₹${rupees / 2} for half`;
}
