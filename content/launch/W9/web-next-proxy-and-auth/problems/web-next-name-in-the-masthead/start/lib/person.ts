import type { User } from "@/lib/users";

/** The person who is signed in, or null. */
export async function currentPerson(): Promise<User | null> {
  return null;
}
