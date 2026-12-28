"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { currentPerson } from "@/lib/person";
import { createSession, endSession, endSessionsOf } from "@/lib/sessions";
import { checkPassword } from "@/lib/users";

export async function signIn(_previous: string, formData: FormData): Promise<string> {
  const user = await checkPassword(String(formData.get("email") ?? ""), String(formData.get("password") ?? ""));
  if (!user) return "Email or password is not right.";

  (await cookies()).set("session", await createSession(user.id), { httpOnly: true, sameSite: "lax", path: "/" });
  redirect("/desk");
}

/** Sign out: this device alone. */
export async function signOut(): Promise<void> {
  const store = await cookies();
  const id = store.get("session")?.value;
  if (id) await endSession(id);
  store.delete("session");
  redirect("/sign-in");
}

/** Sign out on all devices. */
export async function signOutEverywhere(): Promise<void> {
  const person = await currentPerson();
  if (person) await endSessionsOf(person.id);
  (await cookies()).delete("session");
  redirect("/sign-in");
}
