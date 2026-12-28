import Link from "next/link";
import { listBookings } from "@/lib/bookings";

export default async function Page() {
  const bookings = await listBookings();
  return (
    <main>
      <h1>Sunday&apos;s camp at the Town Hall</h1>
      <p className="big">{`Booked so far: ${bookings.length}`}</p>
      <nav>
        <Link href="/slots">All bookings</Link>
        <Link href="/slots/new">Book a time</Link>
      </nav>
    </main>
  );
}
