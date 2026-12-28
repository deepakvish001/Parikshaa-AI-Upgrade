import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { dayLabel, getEvents, wards } from "@/lib/events";

type Props = { params: Promise<{ slug: string }> };

async function findEvent({ params }: Props) {
  const { slug } = await params;
  const event = (await getEvents()).find((one) => one.slug === slug);
  return event ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const event = await findEvent(props);
  return { title: `${event.title} | Nadipur Today` };
}

export default async function EventPage(props: Props) {
  const event = await findEvent(props);
  const ward = wards.find((one) => one.slug === event.ward);
  return (
    <main>
      <h1>{event.title}</h1>
      <ul className="facts">
        <li>{`${dayLabel(event.date)}, ${event.time}`}</li>
        <li>{event.place}</li>
        <li>
          <Link href={`/wards/${event.ward}`}>{ward?.name}</Link>
        </li>
      </ul>
      <p>{event.about}</p>
    </main>
  );
}
