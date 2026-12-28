import { moveCamp } from "@/lib/camps";

// The office changes the day of a camp here.
export async function PUT(request: Request, { params }: { params: Promise<{ slug: string }> }): Promise<Response> {
  const { day } = (await request.json()) as { day: string };
  moveCamp((await params).slug, day);
  return Response.json({ day });
}
