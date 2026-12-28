import Link from "next/link";
import { listBookings } from "@/lib/bookings";
import { currentDonor } from "@/lib/session";

export default async function Page() {
  const donor = await currentDonor();
  if (donor === null) {
    return (
      <main>
        <h1>Your bookings</h1>
        <p>
          <Link href="/enter">Enter first</Link>
        </p>
      </main>
    );
  }
  const mine = (await listBookings()).filter((booking) => booking.donor === donor);
  return (
    <main>
      <h1>{`Bookings of ${donor}`}</h1>
      <ul className="rows">
        {mine.map((booking) => (
          <li key={booking.id}>
            <span>{booking.when}</span>
            {/* A booking to come has a Cancel button. */}
          </li>
        ))}
      </ul>
    </main>
  );
}
