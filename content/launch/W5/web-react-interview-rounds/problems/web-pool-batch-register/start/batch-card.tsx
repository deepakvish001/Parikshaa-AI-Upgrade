import type { Batch } from "./batches";

/** One batch of the register. For now it knows only its name, time and ages. */
export default function BatchCard({ batch }: { batch: Batch }) {
  return (
    <section className="batch" aria-labelledby={`${batch.id}-name`}>
      <h2 id={`${batch.id}-name`} tabIndex={-1}>{batch.name}</h2>
      <p className="when">{batch.time}, {batch.fromAge} to {batch.toAge} years</p>
    </section>
  );
}
