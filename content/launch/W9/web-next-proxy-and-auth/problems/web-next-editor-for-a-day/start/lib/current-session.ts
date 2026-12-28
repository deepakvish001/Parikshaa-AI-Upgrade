import { cookies } from "next/headers";
import { readSession, type Session } from "@/lib/sessions";

/** The session of this request, or null when nobody is signed in. */
export async function currentSession(): Promise<Session | null> {
  const id = (await cookies()).get("session")?.value;
  return id ? readSession(id) : null;
}
