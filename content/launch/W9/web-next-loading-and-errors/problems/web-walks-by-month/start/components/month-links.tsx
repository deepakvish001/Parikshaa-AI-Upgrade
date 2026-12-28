import Link from "next/link";
import { MONTHS } from "@/lib/months";

export function MonthLinks() {
  return (
    <nav className="months" aria-label="Months">
      {MONTHS.map((month) => (
        <Link key={month.id} href={`/walks?month=${month.id}`}>
          {month.name}
        </Link>
      ))}
    </nav>
  );
}
