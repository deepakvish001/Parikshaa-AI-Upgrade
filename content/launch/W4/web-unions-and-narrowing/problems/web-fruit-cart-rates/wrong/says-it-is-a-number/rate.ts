/** What the board says beside one fruit. */
export function rateText(price: number | string): string {
  const rupees = price as number;
  return `₹${rupees} a kg, ₹${rupees / 2} for half`;
}
