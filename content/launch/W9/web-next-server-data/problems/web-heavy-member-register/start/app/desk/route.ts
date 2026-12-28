import { forgetOpened, opened, rename } from "@/lib/register";

// GET: how often the register was opened. POST starts the count again; with {"id", "name"} it also corrects a name.
export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json({ opened: opened() });
}

export async function POST(request: Request) {
  const { id, name } = (await request.json()) as { id?: string; name?: string };
  if (id !== undefined && name !== undefined) rename(id, name);
  forgetOpened();
  return Response.json({ opened: opened() });
}
