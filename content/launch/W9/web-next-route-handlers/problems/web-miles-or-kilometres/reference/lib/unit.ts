import { cookies, headers } from "next/headers";
import type { Unit } from "./treks";

export const isUnit = (value: unknown): value is Unit => value === "km" || value === "mi";

/** The unit for whoever is asking just now: what they have chosen, else what is usual where they live. */
export async function unitForVisitor(): Promise<Unit> {
  const chosen = (await cookies()).get("unit")?.value;
  if (isUnit(chosen)) return chosen;
  const languages = (await headers()).get("accept-language") ?? "";
  return languages.trim().toLowerCase().startsWith("en-us") ? "mi" : "km";
}
