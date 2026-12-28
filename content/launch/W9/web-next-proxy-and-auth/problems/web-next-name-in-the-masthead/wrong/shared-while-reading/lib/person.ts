import { cookies } from "next/headers";
import { readSession } from "@/lib/sessions";
import { findUser, type User } from "@/lib/users";

async function load(): Promise<User | null> {
  const id = (await cookies()).get("session")?.value;
  const session = id ? await readSession(id) : null;
  return session ? findUser(session.userId) : null;
}


let running: Promise<User | null> | undefined;

// Whoever asks while the store is being read gets the same answer.
export function currentPerson(): Promise<User | null> {
  running ??= load().finally(() => {
    running = undefined;
  });
  return running;
}
