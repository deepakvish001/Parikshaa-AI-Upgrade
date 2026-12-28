import Link from "next/link";
import { getPrintedGuide, getWeaver } from "@/lib/register";

export async function generateStaticParams() {
  const guide = await getPrintedGuide();
  return guide.map(({ slug }) => ({ slug }));
}

export default async function WeaverPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const weaver = await getWeaver(slug);
  if (!weaver) {
    return (
      <main>
        <h1>We do not know this weaver</h1>
        <p>
          <Link href="/">See all weavers</Link>
        </p>
      </main>
    );
  }

  return (
    <main>
      <h1>{weaver.name}</h1>
      <div className="profile">
        <p>{weaver.about}</p>
        <p className="soft">{weaver.town}</p>
      </div>
    </main>
  );
}
