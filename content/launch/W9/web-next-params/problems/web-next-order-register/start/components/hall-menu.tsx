import Link from "next/link";

const halls = ["Silk", "Wool", "Dye & Print", "Jute"];

export function HallMenu() {
  return (
    <nav className="halls" aria-label="Halls">
      <Link href="/orders">All halls</Link>
      {halls.map((hall) => (
        <Link key={hall} href={`/orders?${new URLSearchParams({ hall })}`}>
          {hall}
        </Link>
      ))}
    </nav>
  );
}
