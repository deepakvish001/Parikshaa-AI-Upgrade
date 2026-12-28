import { useEffect, useState } from "react";
import { getTimings, type Supply } from "./server";
import SupplyList from "./supply-list";

export default function WardTimings({ ward }: { ward: string }) {
  const [rows, setRows] = useState<Supply[]>([]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    getTimings(ward).then(setRows, () => setFailed(true));
  }, [ward]);

  if (failed) return <p role="alert">Could not get the timings.</p>;
  if (rows.length === 0) return <p role="status">Asking the water office…</p>;
  return <SupplyList rows={rows} />;
}
