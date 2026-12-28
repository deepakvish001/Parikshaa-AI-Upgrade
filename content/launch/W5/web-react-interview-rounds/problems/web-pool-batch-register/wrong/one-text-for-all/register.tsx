import { useCallback, useState } from "react";
import BatchCard from "./batch-card";
import { batches } from "./batches";
import type { Swimmer } from "./batches";

const nobody: Swimmer[] = [];

export default function Register() {
  // One list for each batch, by its id, in the order in which people came.
  const [lists, setLists] = useState<Record<string, Swimmer[]>>({});

  const [name, setName] = useState("");

  const add = useCallback((batchId: string, swimmer: Swimmer) => {
    setLists((now) => ({ ...now, [batchId]: [...(now[batchId] ?? nobody), swimmer] }));
  }, []);

  const takeOut = useCallback((batchId: string, id: number) => {
    setLists((now) => ({ ...now, [batchId]: (now[batchId] ?? nobody).filter((swimmer) => swimmer.id !== id) }));
  }, []);

  let swimming = 0;
  let waiting = 0;
  for (const batch of batches) {
    const came = (lists[batch.id] ?? nobody).length;
    swimming += Math.min(came, batch.limit);
    waiting += Math.max(came - batch.limit, 0);
  }

  return (
    <div className="register">
      <p className="whole" id="whole" aria-live="polite">Whole pool: {swimming} swimming, {waiting} waiting</p>
      {batches.map((batch) => (
        <BatchCard key={batch.id} batch={batch} list={lists[batch.id] ?? nobody} onAdd={add} onTakeOut={takeOut} name={name} onName={setName} />
      ))}
    </div>
  );
}
