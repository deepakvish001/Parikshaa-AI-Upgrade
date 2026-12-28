import { cookies } from "next/headers";
import { isUnit } from "@/lib/unit";

export async function PUT(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const unit = typeof body === "object" && body !== null && "unit" in body ? body.unit : undefined;
  if (!isUnit(unit)) return Response.json({ error: 'unit is "km" or "mi"' }, { status: 400 });
  (await cookies()).set("unit", unit, { path: "/", maxAge: 31536000, httpOnly: true, sameSite: "lax" });
  return Response.json({ unit });
}

export async function DELETE() {
  (await cookies()).delete("unit");
  return new Response(null, { status: 204 });
}
