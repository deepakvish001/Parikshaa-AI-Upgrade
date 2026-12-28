import { byTime, EventList } from "@/components/event-list";
import { dayLabel, getEvents, wards } from "@/lib/events";

export default async function Page() {
  const events = (await getEvents()).sort(byTime);
  const days = [...new Set(events.map((event) => event.date))];
  const wardName = (slug: string) => wards.find((ward) => ward.slug === slug)?.name;
  return (
    <main>
      <h1>Events in Nadipur</h1>
      {days.map((day) => (
        <section key={day}>
          <h2>{dayLabel(day)}</h2>
          <EventList events={events.filter((event) => event.date === day)} note={(event) => `${event.time}, ${wardName(event.ward)}`} />
        </section>
      ))}
    </main>
  );
}
