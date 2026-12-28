import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findCamp } from "@/lib/camps";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const camp = findCamp((await params).slug);
  if (camp === null) notFound();
  const title = `Blood donation in ${camp.town}`;
  return {
    title,
    description: camp.text,
    openGraph: {
      type: "website",
      siteName: "Raktdaan Camp",
      title,
      description: camp.text,
      url: `/camps/${camp.slug}`,
      images: [{ url: camp.picture, width: 1200, height: 630, alt: `${camp.town}, the camp` }],
    },
  };
}

export default async function CampPage({ params }: Props) {
  const camp = findCamp((await params).slug);
  if (camp === null) notFound();
  const event = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: `Blood donation in ${camp.town}`,
    startDate: camp.from,
    endDate: camp.to,
    location: { "@type": "Place", name: camp.hall, address: camp.town },
    organizer: { "@type": "Organization", name: camp.host },
  };
  // A "<" in the data could end the script. Written as \u003c it is the same text to every reader of JSON.
  const json = JSON.stringify(event).replaceAll("&", "&amp;").replaceAll("<", "&lt;");
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
      <h1>{`Blood donation in ${camp.town}`}</h1>
      <p>{camp.text}</p>
      <p className="note">{`${camp.hall}. Run by ${camp.host}.`}</p>
    </main>
  );
}
