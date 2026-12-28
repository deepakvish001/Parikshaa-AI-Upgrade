import { failNext, hold, olderAsked } from "@/lib/wire-room";

export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ olderAsked: olderAsked() });
}

/** For trying the page: {"fail": 1}, {"hold": true} or {"hold": false}. */
export async function POST(request: Request) {
  const wish = await request.json();
  if (typeof wish.fail === "number") failNext(wish.fail);
  if (typeof wish.hold === "boolean") hold(wish.hold);
  return new Response(null, { status: 204 });
}
