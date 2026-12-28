"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createSession, endSession } from "@/lib/sessions";
import { checkPassword, findUserByEmail } from "@/lib/users";

export async function signIn(_previous: string, formData: FormData): Promise<string> {
  const email = String(formData.get("email") ?? "");
  if (!(await findUserByEmail(email))) return "We do not know this email.";
  const user = await checkPassword(email, String(formData.get("password") ?? ""));
  if (!user) return "Email or password is not right.";

  const id = await createSession(user.id);
  (await cookies()).set("session", id, { httpOnly: true, sameSite: "lax", path: "/" });
  redirect("/desk");
}

export async function signOut(): Promise<void> {
  const store = await cookies();
  const id = store.get("session")?.value;
  if (id) await endSession(id);
  store.delete("session");
  redirect("/sign-in");
}
