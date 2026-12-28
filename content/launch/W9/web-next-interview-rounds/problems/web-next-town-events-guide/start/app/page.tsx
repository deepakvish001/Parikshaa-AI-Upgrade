import { getEvents } from "@/lib/events";

export default async function Page() {
  const events = await getEvents();
  return (
    <main>
      <h1>Events in Nadipur</h1>
      <ul className="events">
        {events.map((event) => (
          <li key={event.slug}>{event.title}</li>
        ))}
      </ul>
    </main>
  );
}
