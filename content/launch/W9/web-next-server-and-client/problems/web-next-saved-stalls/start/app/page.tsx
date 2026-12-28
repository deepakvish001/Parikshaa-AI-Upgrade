import { StallSaver } from "@/components/stall-saver";
import { stalls } from "@/lib/stalls";

export default function HomePage() {
  return (
    <main>
      <h1>Stalls to come back to</h1>
      <StallSaver stalls={stalls} />
    </main>
  );
}
