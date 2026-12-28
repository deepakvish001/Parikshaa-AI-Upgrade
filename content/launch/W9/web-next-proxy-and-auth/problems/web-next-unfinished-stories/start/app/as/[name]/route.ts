import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createSession } from "@/lib/sessions";
import { findUser } from "@/lib/users";

// For trying the site: signs in without a password. A real site has no such address.
export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const user = await findUser((await params).name);
  const store = await cookies();
  if (user) store.set("session", await createSession(user.id), { httpOnly: true, sameSite: "lax", path: "/" });
  else store.delete("session");
  redirect(user ? "/drafts" : "/");
}
