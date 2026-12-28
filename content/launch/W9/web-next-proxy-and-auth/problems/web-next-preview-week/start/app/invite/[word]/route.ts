import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function GET(_request: Request, { params }: { params: Promise<{ word: string }> }) {
  const { word } = await params;
  if (word !== "river-boat") redirect("/coming-soon");
  (await cookies()).set("preview", "yes", { httpOnly: true, sameSite: "lax", path: "/" });
  redirect("/");
}
