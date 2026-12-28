import { rollOf } from "@/lib/roll";

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const walkers = await rollOf(slug);
  return Response.json(walkers);
}
