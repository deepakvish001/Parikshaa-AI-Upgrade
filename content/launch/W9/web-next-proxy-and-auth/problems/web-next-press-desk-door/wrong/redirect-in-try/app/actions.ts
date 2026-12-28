"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createSession, endSession } from "@/lib/sessions";
import { checkPassword } from "@/lib/users";

export async function signIn(_previous: string, formData: FormData): Promise<string> {
  const user = await checkPassword(String(formData.get("email") ?? ""), String(formData.get("password") ?? ""));
  if (!user) return "Email or password is not right.";

  try {
    const id = await createSession(user.id);
    (await cookies()).set("session", id, { httpOnly: true, sameSite: "lax", path: "/" });
    redirect("/desk");
  } catch {
    return "Something went wrong. Please try again.";
  }
}

export async function signOut(): Promise<void> {
  const store = await cookies();
  const id = store.get("session")?.value;
  if (id) await endSession(id);
  store.delete("session");
  redirect("/sign-in");
}
