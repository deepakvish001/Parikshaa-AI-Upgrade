import { setAway } from "@/lib/roster";

// The office's own switch: POST {"name": "Kamla Negi", "away": true}
export async function POST(request: Request) {
  const { name, away } = (await request.json()) as { name: string; away: boolean };
  setAway(name, away);
  return Response.json({ name, away });
}
