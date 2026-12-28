import { Suspense, use, useEffect, useMemo, useState } from "react";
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
  const safe = useMemo(() => answer.catch((): Paper[] => []), [answer]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let wanted = true;
    setFailed(false);
    answer.catch(() => wanted && setFailed(true));
    return () => { wanted = false; };
  }, [answer]);

  return (
    <section className="desk" id={desk.id}>
      <h2>{desk.name}</h2>
      <div className="papers">
        <DeskBoundary name={desk.name} failed={failed} onRetry={() => setAttempt(attempt + 1)}>
          <Suspense fallback={<p className="waiting">Opening the desk…</p>}>
            <Papers answer={safe} />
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
