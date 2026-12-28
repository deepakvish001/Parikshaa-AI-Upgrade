import { openGate, shutGate } from "@/lib/gate";
import { radiosOn } from "@/lib/radio";

// A listener on the way. GET /listen opens /api/radio while the second call has not been made yet, and tells what has
// come so far ("first") and what came after ("later"). GET /listen?leave=yes goes away after the first call, and tells
// how many radios are still on then.
const after = (ms: number) => new Promise<null>((done) => setTimeout(() => done(null), ms));

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const leave = new AbortController();
  const team = query.get("team");
  shutGate();
  try {
    const asked = fetch(`http://127.0.0.1:${process.env.PORT}/api/radio${team === null ? "" : `?team=${team}`}`, { signal: leave.signal });
    const early = await Promise.race([asked, after(3500)]);
    let first = "";
    let later = "";
    const text = new TextDecoder();
    const reader = early?.body?.getReader();
    let next = reader?.read();
    if (reader && next) {
      for (let part = await Promise.race([next, after(1000)]); part && !part.done; part = await Promise.race([next, after(500)])) {
        first += text.decode(part.value, { stream: true });
        next = reader.read();
      }
    }
    if (query.get("leave") !== null) {
      next?.catch(() => null);
      asked.catch(() => null);
      leave.abort();
      for (let i = 0; i < 40 && radiosOn() > 0; i++) await after(50);
      return Response.json({ first, on: radiosOn() });
    }
    openGate();
    if (reader && next) for (let part = await next; !part.done; part = await reader.read()) later += text.decode(part.value, { stream: true });
    else later = await (await asked).text();
    return Response.json({ first, later });
  } finally {
    openGate();
  }
}
