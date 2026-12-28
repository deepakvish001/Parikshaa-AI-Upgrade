import { cookies } from "next/headers";
import { readSession } from "@/lib/sessions";
import { findUser, type User } from "@/lib/users";

async function load(): Promise<User | null> {
  const id = (await cookies()).get("session")?.value;
  const session = id ? await readSession(id) : null;
  return session ? findUser(session.userId) : null;
}


let person: Promise<User | null> | undefined;

export function currentPerson(): Promise<User | null> {
  person ??= load();
  return person;
}
