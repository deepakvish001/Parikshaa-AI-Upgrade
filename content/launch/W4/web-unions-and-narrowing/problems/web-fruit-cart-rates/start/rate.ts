/** What the board says beside one fruit. */
export function rateText(price: number | string): string {
  // Words cannot be cut in half.
  return `₹${price} a kg, ₹${price / 2} for half`;
}
