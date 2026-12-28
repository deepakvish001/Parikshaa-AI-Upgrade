import { addSaved, currentReader } from "@/lib/readers";

// The app on a reader's phone saves stories here.
export async function POST(request: Request) {
  const reader = await currentReader();
  if (!reader) return new Response(null, { status: 401 });
  await addSaved(reader.id, String((await request.json()).title));
  return new Response(null, { status: 204 });
}
