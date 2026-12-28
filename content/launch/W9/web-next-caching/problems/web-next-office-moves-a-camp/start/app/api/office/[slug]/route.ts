import { moveCamp } from "@/lib/office";

// Changes a camp at the office. The site hears nothing of it here.
export async function PUT(request: Request, { params }: { params: Promise<{ slug: string }> }): Promise<Response> {
  const { day } = (await request.json()) as { day: string };
  moveCamp((await params).slug, day);
  return Response.json({ day });
}
