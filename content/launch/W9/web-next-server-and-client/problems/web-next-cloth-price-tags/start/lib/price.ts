export type Unit = "metre" | "saree";

const METRES_IN_A_SAREE = 5.5;

/** priceLabel(480, "saree") is "₹2,640 a saree". Half a rupee goes up. */
export function priceLabel(perMetre: number, unit: Unit): string {
  const rupees = unit === "saree" ? Math.round(perMetre * METRES_IN_A_SAREE) : perMetre;
  return `₹${rupees.toLocaleString("en-IN")} a ${unit}`;
}
