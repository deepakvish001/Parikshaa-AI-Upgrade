import { oneMoreDonation } from "@/lib/register";

// The nurse's computer: this donor has just given blood.
export async function POST(request: Request): Promise<Response> {
  const { key } = (await request.json()) as { key: string };
  oneMoreDonation(key);
  return Response.json({ thanks: true });
}
