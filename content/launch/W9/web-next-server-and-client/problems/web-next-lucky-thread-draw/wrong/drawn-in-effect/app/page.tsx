import { LuckyTicket } from "@/components/lucky-ticket";
import { shows } from "@/lib/shows";

export default function HomePage() {
  return (
    <main>
      <h1>The lucky thread</h1>
      <p>Every visitor gets a thread. Look for yours on the big loom: the weavers tie it into the cloth of the fair.</p>
      <LuckyTicket shows={shows} />
    </main>
  );
}
