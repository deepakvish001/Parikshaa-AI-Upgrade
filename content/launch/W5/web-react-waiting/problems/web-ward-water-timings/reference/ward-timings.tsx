import { useEffect, useState } from "react";
import { getTimings, type Supply } from "./server";
import SupplyList from "./supply-list";

export default function WardTimings({ ward }: { ward: string }) {
  // null: no answer yet. An empty list is an answer.
  const [rows, setRows] = useState<Supply[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    getTimings(ward).then(setRows, () => setFailed(true));
  }, [ward]);

  if (failed) return <p role="alert">Could not get the timings.</p>;
  if (rows === null) return <p role="status">Asking the water office…</p>;
  if (rows.length === 0) return <p className="empty">No supply is planned in this ward today.</p>;
  return <SupplyList rows={rows} />;
}
