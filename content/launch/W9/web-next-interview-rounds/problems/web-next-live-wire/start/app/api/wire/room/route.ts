import { resetWire } from "@/lib/wire";
import { failNext, hold, olderAsked, resetRoom } from "@/lib/wire-room";

export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ olderAsked: olderAsked() });
}

/** For trying the page: {"fail": 1}, {"hold": true}, {"hold": false}, or {"reset": true} for the wire of this morning. */
export async function POST(request: Request) {
  const wish = await request.json();
  if (wish.reset === true) {
    resetWire();
    resetRoom();
  }
  if (typeof wish.fail === "number") failNext(wish.fail);
  if (typeof wish.hold === "boolean") hold(wish.hold);
  return new Response(null, { status: 204 });
}
