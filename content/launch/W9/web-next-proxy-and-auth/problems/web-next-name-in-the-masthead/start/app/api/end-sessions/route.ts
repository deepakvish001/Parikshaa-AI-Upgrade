import { endAllSessions } from "@/lib/sessions";

export async function POST() {
  await endAllSessions();
  return new Response(null, { status: 204 });
}
