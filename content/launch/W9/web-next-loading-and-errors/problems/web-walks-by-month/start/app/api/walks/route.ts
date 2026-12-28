import { guideSays } from "@/lib/walks";

export async function GET(request: Request) {
  return Response.json(await guideSays(new URL(request.url).searchParams.get("month") ?? ""));
}
