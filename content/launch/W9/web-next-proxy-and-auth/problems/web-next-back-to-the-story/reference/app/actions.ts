"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createSession } from "@/lib/sessions";
import { placeToGo } from "@/lib/come-back";
import { checkPassword } from "@/lib/users";

export async function signIn(_previous: string, formData: FormData): Promise<string> {
  const user = await checkPassword(String(formData.get("email") ?? ""), String(formData.get("password") ?? ""));
  if (!user) return "Email or password is not right.";

  (await cookies()).set("session", await createSession(user.id), { httpOnly: true, sameSite: "lax", path: "/" });
  redirect(placeToGo(formData.get("next")));
}
