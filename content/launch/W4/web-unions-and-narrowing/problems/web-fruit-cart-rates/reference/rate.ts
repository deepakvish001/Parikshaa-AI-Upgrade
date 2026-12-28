/** What the board says beside one fruit. */
export function rateText(price: number | string): string {
  if (typeof price === "string") return price;
  return `₹${price} a kg, ₹${price / 2} for half`;
}
