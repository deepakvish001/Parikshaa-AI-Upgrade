import type { Report } from "@/lib/wire";

export function ReportLine({ report }: { report: Report }) {
  return (
    <li className="report">
      <time>{report.time}</time>
      <p>{report.text}</p>
      <small>{report.ward}</small>
    </li>
  );
}
