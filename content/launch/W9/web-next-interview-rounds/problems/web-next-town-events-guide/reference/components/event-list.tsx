import Link from "next/link";
import type { ReactNode } from "react";
import type { TownEvent } from "@/lib/events";

export const byTime = (a: TownEvent, b: TownEvent) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`);

export function EventList({ events, note }: { events: TownEvent[]; note: (event: TownEvent) => ReactNode }) {
  return (
    <ul className="events">
      {events.map((event) => (
        <li key={event.slug}>
          <Link href={`/events/${event.slug}`}>{event.title}</Link>
          <span className="soft">{note(event)}</span>
        </li>
      ))}
    </ul>
  );
}
