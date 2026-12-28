import { listBookings } from "@/lib/bookings";

export const dynamic = "force-dynamic";

// The paper on the desk's wall: every booking of everybody.
export default async function BoardPage() {
  const bookings = await listBookings();
  return (
    <main>
      <h1>The desk&apos;s board</h1>
      <ul className="rows">
        {bookings.map((booking) => (
          <li key={booking.id}>{`${booking.id}: ${booking.donor}, ${booking.when}${booking.given ? ", given" : ""}`}</li>
        ))}
      </ul>
    </main>
  );
}
