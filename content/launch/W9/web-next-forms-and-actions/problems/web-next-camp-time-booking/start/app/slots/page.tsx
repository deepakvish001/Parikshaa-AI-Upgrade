import Link from "next/link";
import { listBookings } from "@/lib/bookings";

export default async function SlotsPage() {
  const bookings = await listBookings();
  return (
    <main>
      <h1>All bookings</h1>
      <ul className="rows">
        {bookings.map((booking) => (
          <li key={booking.id}>{`${booking.time} ${booking.name}`}</li>
        ))}
      </ul>
      <nav>
        <Link href="/">Home</Link>
        <Link href="/slots/new">Book a time</Link>
      </nav>
    </main>
  );
}
