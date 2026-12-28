import { sealOf } from "@/lib/seal";

// Plays the payment service: POST a text, and get the seal that the service would send with it.
export async function POST(request: Request) {
  return Response.json({ seal: sealOf(await request.text()) });
}
