import { cookies, headers } from "next/headers";
import type { Unit } from "./treks";

export const isUnit = (value: unknown): value is Unit => value === "km" || value === "mi";

export async function unitForVisitor(): Promise<Unit> {
  const languages = (await headers()).get("accept-language") ?? "";
  if (languages.trim().toLowerCase().startsWith("en-us")) return "mi";
  const chosen = (await cookies()).get("unit")?.value;
  return isUnit(chosen) ? chosen : "km";
}
