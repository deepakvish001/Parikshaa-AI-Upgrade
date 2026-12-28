import { openRadio, type Call } from "@/lib/radio";

export async function GET() {
  const radio = openRadio();
  const calls: Call[] = [];
  for (let call = await radio.next(); call !== null; call = await radio.next()) calls.push(call);
  return Response.json(calls);
}
