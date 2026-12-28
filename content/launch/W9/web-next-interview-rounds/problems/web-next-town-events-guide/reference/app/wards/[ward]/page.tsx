import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { byTime, EventList } from "@/components/event-list";
import { dayLabel, getEvents, wards } from "@/lib/events";

type Props = { params: Promise<{ ward: string }> };

async function findWard({ params }: Props) {
  const { ward } = await params;
  return wards.find((one) => one.slug === ward) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const ward = await findWard(props);
  return { title: `Events in ${ward.name} | Nadipur Today` };
}

export default async function WardPage(props: Props) {
  const ward = await findWard(props);
  const events = (await getEvents()).filter((event) => event.ward === ward.slug).sort(byTime);
  return (
    <main>
      <h1>Events in {ward.name}</h1>
      {events.length === 0 ? (
        <p>No events in {ward.name} yet</p>
      ) : (
        <EventList events={events} note={(event) => `${dayLabel(event.date)}, ${event.time}`} />
      )}
    </main>
  );
}
