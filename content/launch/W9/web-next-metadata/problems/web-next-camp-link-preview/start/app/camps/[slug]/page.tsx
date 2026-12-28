import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findCamp } from "@/lib/camps";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const camp = findCamp((await params).slug);
  if (camp === null) notFound();
  return { title: `Blood donation in ${camp.town}`, description: camp.text };
}

export default async function CampPage({ params }: Props) {
  const camp = findCamp((await params).slug);
  if (camp === null) notFound();
  return (
    <main>
      <h1>{`Blood donation in ${camp.town}`}</h1>
      <p>{camp.text}</p>
      <p className="note">{`${camp.hall}. Run by ${camp.host}.`}</p>
    </main>
  );
}
