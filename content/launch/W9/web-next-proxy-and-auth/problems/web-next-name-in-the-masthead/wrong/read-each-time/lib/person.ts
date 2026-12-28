import { cookies } from "next/headers";
import { readSession } from "@/lib/sessions";
import { findUser, type User } from "@/lib/users";

export async function currentPerson(): Promise<User | null> {
  const id = (await cookies()).get("session")?.value;
  const session = id ? await readSession(id) : null;
  return session ? findUser(session.userId) : null;
}

