"use server";

import { revalidatePath, revalidateTag, unstable_cache } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const kept = unstable_cache(async () => 1, ["one"], { tags: ["one"] });

export async function add(_state: string, formData: FormData): Promise<string> {
  (await cookies()).set("a", String(formData.get("a")));
  revalidatePath("/");
  revalidateTag("one", "max");
  if (formData.get("a") === "go") redirect("/1");
  return String(await kept());
}
