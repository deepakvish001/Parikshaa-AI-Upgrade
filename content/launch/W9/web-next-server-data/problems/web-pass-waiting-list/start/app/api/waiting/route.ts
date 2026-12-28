import { join, waitingList } from "@/lib/waiting";

export async function GET() {
  try {
    return Response.json(await waitingList());
  } catch {
    return Response.json({ error: "The list cannot be read just now" }, { status: 503 });
  }
}

export async function POST(request: Request) {
  const { name } = (await request.json()) as { name: string };
  return Response.json({ place: await join(name) }, { status: 201 });
}
