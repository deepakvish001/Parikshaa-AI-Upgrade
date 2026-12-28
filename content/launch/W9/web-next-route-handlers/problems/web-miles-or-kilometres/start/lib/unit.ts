import type { Unit } from "./treks";

/** The unit for whoever is asking just now. */
export async function unitForVisitor(): Promise<Unit> {
  return "km";
}
