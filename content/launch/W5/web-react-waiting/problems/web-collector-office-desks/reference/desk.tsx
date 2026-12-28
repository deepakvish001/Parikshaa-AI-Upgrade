import { Suspense, use, useMemo, useState } from "react";
import DeskBoundary from "./desk-boundary";
import PaperRows from "./paper-rows";
import { askDesk, type DeskInfo, type District, type Paper } from "./server";

function Papers({ answer }: { answer: Promise<Paper[]> }) {
  return <PaperRows papers={use(answer)} />;
}

export default function Desk({ desk, district }: { desk: DeskInfo; district: District }) {
  const [attempt, setAttempt] = useState(0);
  // A new district or a new attempt is a new question, and a new promise.
  const answer = useMemo(() => askDesk(desk.id, district), [desk.id, district, attempt]);

  return (
    <section className="desk" id={desk.id}>
      <h2>{desk.name}</h2>
      <div className="papers">
        <DeskBoundary key={`${district} ${attempt}`} name={desk.name} onRetry={() => setAttempt(attempt + 1)}>
          <Suspense fallback={<p className="waiting">Opening the desk…</p>}>
            <Papers answer={answer} />
          </Suspense>
        </DeskBoundary>
      </div>
      <label className="note">
        Note for {desk.name}
        <input type="text" />
      </label>
    </section>
  );
}
