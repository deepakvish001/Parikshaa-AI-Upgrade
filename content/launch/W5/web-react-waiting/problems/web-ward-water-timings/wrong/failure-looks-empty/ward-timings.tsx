import { useEffect, useState } from "react";
import { getTimings, type Supply } from "./server";
import SupplyList from "./supply-list";

export default function WardTimings({ ward }: { ward: string }) {
  const [rows, setRows] = useState<Supply[] | null>(null);

  useEffect(() => {
    getTimings(ward).then(setRows, () => setRows([]));
  }, [ward]);

  if (rows === null) return <p role="status">Asking the water office…</p>;
  if (rows.length === 0) return <p className="empty">No supply is planned in this ward today.</p>;
  return <SupplyList rows={rows} />;
}
