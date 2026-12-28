import { cookies } from "next/headers";

let key = "";

/** The key of the person whose request this is. It goes from hand to hand as a value and is never laid down. */
export async function whoIsHere(): Promise<string> {
  key = (await cookies()).get("camp-key")?.value ?? "";
  await new Promise((resolve) => setTimeout(resolve, 5));
  return key;
}
