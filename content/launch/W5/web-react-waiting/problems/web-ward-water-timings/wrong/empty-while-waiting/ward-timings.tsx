import { useEffect, useState } from "react";
import { getTimings, type Supply } from "./server";
import SupplyList from "./supply-list";

export default function WardTimings({ ward }: { ward: string }) {
  const [rows, setRows] = useState<Supply[]>([]);
  const [waiting, setWaiting] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    getTimings(ward)
      .then(setRows, () => setFailed(true))
      .finally(() => setWaiting(false));
  }, [ward]);

  if (failed) return <p role="alert">Could not get the timings.</p>;
  return (
    <>
      {waiting && <p role="status">Asking the water office…</p>}
      {rows.length === 0 ? <p className="empty">No supply is planned in this ward today.</p> : <SupplyList rows={rows} />}
    </>
  );
}
