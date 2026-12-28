import { connection } from "next/server";
import { LuckyTicket } from "@/components/lucky-ticket";
import { drawThread } from "@/lib/draw";
import { shows } from "@/lib/shows";

export default async function HomePage() {
  await connection(); // from here on, for every visitor anew
  const firstThread = drawThread();

  return (
    <main>
      <h1>The lucky thread</h1>
      <p>Every visitor gets a thread. Look for yours on the big loom: the weavers tie it into the cloth of the fair.</p>
      <LuckyTicket firstThread={firstThread} shows={shows} />
    </main>
  );
}
