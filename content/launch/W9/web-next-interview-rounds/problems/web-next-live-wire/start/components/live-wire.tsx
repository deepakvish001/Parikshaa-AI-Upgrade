import { ReportLine } from "@/components/report-line";
import type { WirePart } from "@/lib/wire";

export function LiveWire({ first }: { first: WirePart }) {
  return (
    <ul className="wire">
      {first.items.map((report) => (
        <ReportLine key={report.id} report={report} />
      ))}
    </ul>
  );
}
