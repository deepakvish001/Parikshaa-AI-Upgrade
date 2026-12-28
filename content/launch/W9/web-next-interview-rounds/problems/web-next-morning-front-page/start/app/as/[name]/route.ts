import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { startSession } from "@/lib/readers";

// For trying the site: signs in without a password. A real site has no such address.
export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const session = startSession((await params).name);
  const store = await cookies();
  if (session) store.set("session", session, { httpOnly: true, sameSite: "lax", path: "/" });
  else store.delete("session");
  redirect("/");
}
