import { openGate, shutGate } from "@/lib/gate";

// A visitor on a slow evening. GET /visit?path=/x&hold=radio opens that page while one gate is shut, and tells
// in "first" the text that has come so far. Then the answer is let go, and "later" is the text that came after it.
// A piece that is not finished travels hidden, and is moved to its place by a small script; until then nobody sees it.
const seen = (html: string) =>
  html
    .split('<div hidden id="S:')
    .filter((piece, i) => i === 0 || html.includes(`","S:${piece.split('"')[0]}")`))
    .join('<div id="S:');
const words = (html: string) =>
  html
    .replace(/<head[\s\S]*?<\/head>|<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
const after = (ms: number) => new Promise<null>((done) => setTimeout(() => done(null), ms));

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const path = query.get("path") ?? "/";
  const hold = query.get("hold") ?? "";
  shutGate(hold);
  const asked = fetch(`http://127.0.0.1:${process.env.PORT}${path}`);
  let first = "";
  let later = "";
  try {
    const early = await Promise.race([asked, after(3500)]);
    if (early !== null) {
      const reader = early.body!.getReader();
      const text = new TextDecoder();
      let next = reader.read();
      for (let part = await Promise.race([next, after(1000)]); part !== null && !part.done; part = await Promise.race([next, after(500)])) {
        first += text.decode(part.value, { stream: true });
        next = reader.read();
      }
      openGate(hold);
      for (let part = await next; !part.done; part = await reader.read()) later += text.decode(part.value, { stream: true });
    }
  } finally {
    openGate(hold);
  }
  const answer = await asked;
  if (first === "") later = await answer.text();
  return Response.json({ status: answer.status, first: words(seen(first)), later: words(later) });
}
