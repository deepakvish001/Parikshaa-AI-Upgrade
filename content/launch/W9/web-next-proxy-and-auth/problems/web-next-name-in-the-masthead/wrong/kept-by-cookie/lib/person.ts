import { cookies } from "next/headers";
import { readSession } from "@/lib/sessions";
import { findUser, type User } from "@/lib/users";

const people = new Map<string, Promise<User | null>>();

async function load(id: string): Promise<User | null> {
  const session = await readSession(id);
  return session ? findUser(session.userId) : null;
}

export async function currentPerson(): Promise<User | null> {
  const id = (await cookies()).get("session")?.value;
  if (!id) return null;
  if (!people.has(id)) people.set(id, load(id));
  return people.get(id) ?? null;
}
