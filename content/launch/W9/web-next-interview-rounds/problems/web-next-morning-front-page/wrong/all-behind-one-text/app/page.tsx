import { Suspense } from "react";
import { getHeadlines } from "@/lib/front-page";
import { currentReader, readSaved } from "@/lib/readers";
import { askRiverOffice } from "@/lib/river-office";

async function readerAndSaved() {
  const reader = await currentReader();
  return { reader, saved: reader ? await readSaved(reader.id) : [] };
}

async function WholePage() {
  const [headlines, { reader, saved }, river] = await Promise.all([getHeadlines(), readerAndSaved(), askRiverOffice()]);
  return (
    <>
      <h1>{reader ? `Good morning, ${reader.name}` : "Good morning"}</h1>
      <div className="front">
        <section>
          <h2>Top headlines</h2>
          <ol className="headlines">
            {headlines.map(({ id, title, ward }) => (
              <li key={id}>
                <span>{title}</span>
                <small>{ward}</small>
              </li>
            ))}
          </ol>
        </section>
        <aside>
          <section className="box">
            <h2>Saved for later</h2>
            {!reader && <p>Sign in to save stories</p>}
            {reader && saved.length === 0 && <p>Nothing saved yet</p>}
            <ul>
              {saved.map((title) => (
                <li key={title}>{title}</li>
              ))}
            </ul>
          </section>
          <section className="box">
            <h2>River</h2>
            <p>{river}</p>
          </section>
        </aside>
      </div>
    </>
  );
}

export default function FrontPage() {
  return (
    <main>
      <Suspense fallback={<p>Asking the river office…</p>}>
        <WholePage />
      </Suspense>
    </main>
  );
}
