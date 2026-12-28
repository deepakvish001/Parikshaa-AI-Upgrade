import { openRadio } from "@/lib/radio";

export async function GET(request: Request) {
  const team = new URL(request.url).searchParams.get("team");
  const radio = openRadio();
  let lines = "";
  try {
    for (let call = await radio.next(); call !== null; call = await radio.next()) if (team === null || call.team === team) lines += `${JSON.stringify(call)}\n`;
  } catch {
    lines += `${JSON.stringify({ error: "The radio has gone silent" })}\n`;
  }
  radio.close();
  return new Response(lines, { headers: { "content-type": "application/x-ndjson; charset=utf-8", "cache-control": "no-store" } });
}
