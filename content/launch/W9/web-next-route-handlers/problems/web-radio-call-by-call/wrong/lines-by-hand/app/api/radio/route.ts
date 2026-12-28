import { openRadio } from "@/lib/radio";

export async function GET(request: Request) {
  const team = new URL(request.url).searchParams.get("team");
  const radio = openRadio();
  const letters = new TextEncoder();
  const line = (value: object) => letters.encode(`${JSON.stringify(value)}\n`);

  const lines = new ReadableStream<Uint8Array>({
    // Asked for the next piece: wait for one call that is wanted, and hand it on.
    async pull(controller) {
      try {
        let call = await radio.next();
        while (call !== null && team !== null && call.team !== team) call = await radio.next();
        if (call !== null) return controller.enqueue(letters.encode(`{"team":"${call.team}","text":"${call.text}"}\n`));
      } catch (error) {
        console.error(error);
        controller.enqueue(line({ error: "The radio has gone silent" }));
      }
      radio.close();
      controller.close();
    },
    // The listener has left.
    cancel() {
      radio.close();
    },
  });

  return new Response(lines, { headers: { "content-type": "application/x-ndjson; charset=utf-8", "cache-control": "no-store" } });
}
