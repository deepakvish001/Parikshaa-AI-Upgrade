import { useCallback, useState } from "react";
import BatchCard from "./batch-card";
import { batches } from "./batches";
import type { Swimmer } from "./batches";

const nobody: Swimmer[] = [];

export default function Register() {
  // One list for each batch, by its id, in the order in which people came.
  const [lists, setLists] = useState<Record<string, Swimmer[]>>({});

  const [swimming, setSwimming] = useState(0);
  const [waiting, setWaiting] = useState(0);

  const add = useCallback((batchId: string, swimmer: Swimmer, full: boolean) => {
    if (full) setWaiting((now) => now + 1);
    else setSwimming((now) => now + 1);
    setLists((now) => ({ ...now, [batchId]: [...(now[batchId] ?? nobody), swimmer] }));
  }, []);

  const takeOut = useCallback((batchId: string, id: number, waits: boolean) => {
    if (waits) setWaiting((now) => now - 1);
    else setSwimming((now) => now - 1);
    setLists((now) => ({ ...now, [batchId]: (now[batchId] ?? nobody).filter((swimmer) => swimmer.id !== id) }));
  }, []);

  return (
    <div className="register">
      <p className="whole" id="whole" aria-live="polite">Whole pool: {swimming} swimming, {waiting} waiting</p>
      {batches.map((batch) => (
        <BatchCard key={batch.id} batch={batch} list={lists[batch.id] ?? nobody} onAdd={add} onTakeOut={takeOut} />
      ))}
    </div>
  );
}
