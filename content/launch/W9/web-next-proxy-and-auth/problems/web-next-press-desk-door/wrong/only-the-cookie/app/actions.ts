"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createSession } from "@/lib/sessions";
import { checkPassword } from "@/lib/users";

export async function signIn(_previous: string, formData: FormData): Promise<string> {
  const user = await checkPassword(String(formData.get("email") ?? ""), String(formData.get("password") ?? ""));
  if (!user) return "Email or password is not right.";

  const id = await createSession(user.id);
  (await cookies()).set("session", id, { httpOnly: true, sameSite: "lax", path: "/" });
  redirect("/desk");
}

export async function signOut(): Promise<void> {
  (await cookies()).delete("session");
  redirect("/sign-in");
}
