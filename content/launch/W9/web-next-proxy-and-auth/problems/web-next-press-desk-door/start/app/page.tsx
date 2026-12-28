import Image from "next/image";
import Link from "next/link";

export default function FrontPage() {
  return (
    <main>
      <article className="lead">
        <Image src="/photos/monsoon-road.svg" alt="An auto and a person with an umbrella on a wet road" width={1200} height={800} loading="eager" />
        <div>
          <p className="ward">Station Road</p>
          <h1>Second wet day on Station Road</h1>
          <p>Buses are twenty minutes late, but the school gate opens at eight as usual.</p>
          <p>
            <Link href="/desk">Go to the press desk</Link>
          </p>
        </div>
      </article>
    </main>
  );
}
