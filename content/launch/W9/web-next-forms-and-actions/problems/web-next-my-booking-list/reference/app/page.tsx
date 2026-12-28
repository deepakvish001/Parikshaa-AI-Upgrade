import Link from "next/link";
import { listBookings } from "@/lib/bookings";
import { currentDonor } from "@/lib/session";
import { cancelBooking } from "./actions";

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
            {booking.given ? (
              <span className="note">Given, thank you</span>
            ) : (
              <form action={cancelBooking.bind(null, booking.id)}>
                <button aria-label={`Cancel ${booking.when}`}>Cancel</button>
              </form>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}
