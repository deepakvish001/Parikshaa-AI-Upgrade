import { useEffect, useState } from "react";
import { getTimings, type Supply } from "./server";
import SupplyList from "./supply-list";

export default function WardTimings({ ward }: { ward: string }) {
  const [rows, setRows] = useState<Supply[]>([]);
  const [waiting, setWaiting] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    getTimings(ward)
      .then((answer) => {
        setRows(answer);
        setWaiting(false);
      })
      .catch(() => setFailed(true));
  }, [ward]);

  return (
    <>
      {waiting && <p role="status">Asking the water office…</p>}
      {failed && <p role="alert">Could not get the timings.</p>}
      {!waiting && !failed && rows.length === 0 && <p className="empty">No supply is planned in this ward today.</p>}
      {rows.length > 0 && <SupplyList rows={rows} />}
    </>
  );
}
