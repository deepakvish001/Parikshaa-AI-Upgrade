"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { endSession } from "@/lib/sessions";

export async function signOut(): Promise<void> {
  const store = await cookies();
  const id = store.get("session")?.value;
  if (id) await endSession(id);
  store.delete("session");
  redirect("/");
}
