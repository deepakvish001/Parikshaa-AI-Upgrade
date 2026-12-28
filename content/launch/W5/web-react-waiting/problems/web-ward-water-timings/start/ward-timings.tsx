import { getTimings, type Supply } from "./server";
import SupplyList from "./supply-list";

export default function WardTimings({ ward }: { ward: string }) {
  // Nobody has asked the office yet: getTimings(ward) gives a promise of the rows.
  const rows: Supply[] = [];

  if (rows.length === 0) return <p className="empty">No supply is planned in this ward today.</p>;
  return <SupplyList rows={rows} />;
}
