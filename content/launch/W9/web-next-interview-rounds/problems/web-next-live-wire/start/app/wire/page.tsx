import { LiveWire } from "@/components/live-wire";
import { readWire } from "@/lib/wire";

export const metadata = { title: "Live wire | Nadipur Today" };

export default function WirePage() {
  return (
    <main>
      <h1>Live wire</h1>
      <LiveWire first={readWire()} />
    </main>
  );
}
