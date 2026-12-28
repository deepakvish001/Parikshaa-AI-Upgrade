import { requestBags } from "@/lib/request-bags";
import { listRequests } from "@/lib/store";

// The hospitals' own computers come in here, through the same function as the form.
export async function POST(request: Request): Promise<Response> {
  const key = request.headers.get("idempotency-key") ?? "";
  const { hospital, bags } = (await request.json()) as { hospital: string; bags: number };
  if (key === "") return Response.json({ error: "idempotency-key is missing" }, { status: 400 });
  const { id } = await requestBags(key, hospital, bags);
  return Response.json({ id });
}

export async function GET(): Promise<Response> {
  return Response.json(await listRequests());
}
