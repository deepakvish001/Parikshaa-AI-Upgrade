import { cookies } from "next/headers";

// The cookie holds a long random key, and only the server knows whose key it is.
const shared = globalThis as typeof globalThis & { campKeys?: Map<string, string> };
const keys: Map<string, string> = (shared.campKeys ??= new Map());

/** The donor who is asking, or null when nobody has entered. */
export async function currentDonor(): Promise<string | null> {
  const key = (await cookies()).get("camp-key")?.value ?? "";
  return keys.get(key) ?? null;
}

export async function enterAs(name: string): Promise<void> {
  const key = crypto.randomUUID();
  keys.set(key, name);
  (await cookies()).set("camp-key", key, { httpOnly: true, sameSite: "lax" });
}

export async function leave(): Promise<void> {
  (await cookies()).delete("camp-key");
}
