import Image from "next/image";

export default function Page() {
  return (
    <main>
      <article>
        <h1>The river steps are open again</h1>
        <p className="soft">Ghat ward, Monday</p>
        <div className="photo">
          <Image src="/photos/river-ghat.svg" width={1200} height={800} alt="The main ghat on the first dry morning, seen from the boat stand." />
        </div>
        <p className="caption">The main ghat on the first dry morning, seen from the boat stand.</p>
        <p>
          After nine weeks under water, the steps at the main ghat were washed and opened on Monday. Forty people came with
          brooms before six in the morning, and the first boat left for the other bank at seven.
        </p>
        <p>The lower four steps stay closed until the railing is mended. The ward office expects that to take ten days.</p>
      </article>

      <div className="divider">
        <Image src="/drawings/river-line.svg" width={600} height={24} alt="" />
      </div>

      <h2>Also today</h2>
      <ul className="cards">
        <li className="card">
          <h3>Mill Colony gets its night bus back</h3>
          <p>The last one now leaves Station Road at 10:40.</p>
        </li>
        <li className="card">
          <h3>Old Bazaar shops stay open late</h3>
          <p>Until nine every evening of the festival week.</p>
        </li>
        <li className="card">
          <h3>A new water tank for Tekdi</h3>
          <p>Work begins after the school exams.</p>
        </li>
      </ul>
    </main>
  );
}
