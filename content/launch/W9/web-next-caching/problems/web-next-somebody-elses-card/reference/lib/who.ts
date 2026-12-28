import { cookies } from "next/headers";

/** The key of the person whose request this is. It goes from hand to hand as a value and is never laid down. */
export async function whoIsHere(): Promise<string> {
  return (await cookies()).get("camp-key")?.value ?? "";
}
