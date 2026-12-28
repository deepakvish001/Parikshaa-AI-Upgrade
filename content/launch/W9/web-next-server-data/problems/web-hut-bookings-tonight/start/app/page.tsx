import { Hut } from "@/components/hut";
import { HUTS } from "@/lib/huts";

// Drawn anew for each visit: groups come and go all evening.
export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <main>
      <h1>Huts tonight</h1>
      <p className="soft">Each hut is asked by radio when this page opens.</p>
      <div className="huts">
        {HUTS.map((hut) => (
          <Hut key={hut.id} hut={hut} />
        ))}
      </div>
    </main>
  );
}
