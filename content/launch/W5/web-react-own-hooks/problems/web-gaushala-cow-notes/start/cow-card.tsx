import type { Cow } from "./cowshed";
import { useSaved } from "./use-saved";

export default function CowCard({ cow }: { cow: Cow }) {
  // One card for all the cows: when another cow is chosen, only the keys change.
  const [note, setNote] = useSaved<string>(`${cow.id}/note`, "");
  const [medicine, setMedicine] = useSaved<boolean>(`${cow.id}/medicine`, false);
  const [feed, setFeed] = useSaved<number>(`${cow.id}/feed`, 4);

  const less = () => setFeed((kg) => Math.max(0, kg - 1));
  const moreAtBothMeals = () => {
    setFeed((kg) => kg + 1); // morning
    setFeed((kg) => kg + 1); // evening
  };

  return (
    <section className="card" aria-labelledby="cow-name">
      <div>
        <h2 id="cow-name">{cow.name}</h2>
        <p className="about">{cow.about}</p>
      </div>
      <div className="field">
        <label htmlFor="note">Note</label>
        <input id="note" maxLength={60} autoComplete="off" value={note} onChange={(event) => setNote(event.target.value)} />
      </div>
      <label className="tick">
        <input type="checkbox" checked={medicine} onChange={(event) => setMedicine(event.target.checked)} /> Medicine given
      </label>
      <div className="feed">
        <p>Feed for a day <span id="feed" aria-live="polite">{feed} kg</span></p>
        <button type="button" onClick={less}>1 kg less</button>
        <button type="button" onClick={moreAtBothMeals}>1 kg more at both meals</button>
      </div>
    </section>
  );
}
