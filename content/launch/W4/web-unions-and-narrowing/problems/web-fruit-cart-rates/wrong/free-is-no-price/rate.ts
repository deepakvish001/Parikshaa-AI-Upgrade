/** What the board says beside one fruit. */
export function rateText(price: number | string): string {
  if (!price) return "ask at the cart";
  if (typeof price === "string") return price;
  return `₹${price} a kg, ₹${price / 2} for half`;
}
