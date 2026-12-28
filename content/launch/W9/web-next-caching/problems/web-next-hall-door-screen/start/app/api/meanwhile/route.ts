import type { NextRequest } from "next/server";
import { holdTheCount } from "@/lib/hall";

// Opens /today as a donor would, and gives the text that is there while the beds are still being counted.
export async function GET(request: NextRequest): Promise<Response> {
  const donor = request.nextUrl.searchParams.get("donor") ?? "";
  const letGo = holdTheCount();
  const answer = await fetch(`http://127.0.0.1:${process.env.PORT}/today`, { headers: { cookie: `donor=${donor}` } });
  const pieces = answer.body!.pipeThrough(new TextDecoderStream()).getReader();
  const enough = new Promise<null>((resolve) => setTimeout(resolve, 1000, null));

  let html = "";
  while (!textOf(html).includes(donor)) {
    const piece = await Promise.race([pieces.read(), enough]);
    if (piece === null || piece.done) break;
    html += piece.value;
  }
  letGo();
  await pieces.cancel();
  return Response.json({ meanwhile: textOf(html) });
}

/**
 * What a person can see of it by now. A part that comes later is sent in a hidden box, and a line of script
 * moves it to its place: $RC into a gap of the page, $RS into a hole of another box.
 */
function textOf(html: string): string {
  const boxes = new Map([...html.matchAll(/<div hidden id="(S:\w+)">([^]*?)(?=<script|$)/g)].map((m) => [m[1]!, m[2]!]));
  const holes = new Map([...html.matchAll(/\$RS\("(S:\w+)","(P:\w+)"\)/g)].map((m) => [m[2]!, m[1]!]));
  const whole = (box: string): string => (boxes.get(box) ?? "").replace(/<template id="(P:\w+)"><\/template>/g, (_, hole) => whole(holes.get(hole) ?? ""));
  const placed = [...html.matchAll(/\$RC\("B:\w+","(S:\w+)"\)/g)].map((m) => whole(m[1]!));
  return [html.replace(/<div hidden id="S:\w+">[^]*?(?=<script|$)/g, ""), ...placed]
    .join(" ")
    .replace(/<script[^]*?(?:<\/script>|$)/g, "")
    .replace(/<!--[^]*?-->/g, "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
