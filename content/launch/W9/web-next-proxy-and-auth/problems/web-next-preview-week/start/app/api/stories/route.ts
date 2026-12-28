import { stories } from "@/lib/stories";

export function GET() {
  return Response.json(stories.map(({ id, title }) => ({ id, title })));
}
