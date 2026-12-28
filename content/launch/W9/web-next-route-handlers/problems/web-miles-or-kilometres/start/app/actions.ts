"use server";

import { cookies } from "next/headers";

// The page's own buttons. The page is drawn again by itself after an action that has set a cookie.
export async function choose(form: FormData): Promise<void> {
  const unit = form.get("unit") === "mi" ? "mi" : "km";
  (await cookies()).set("unit", unit, { path: "/", maxAge: 31536000, httpOnly: true, sameSite: "lax" });
}
