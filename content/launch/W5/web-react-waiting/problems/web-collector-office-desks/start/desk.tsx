import { Suspense, use, useState } from "react";
import PaperRows from "./paper-rows";
import { askDesk, type DeskInfo, type District, type Paper } from "./server";

function Papers({ answer }: { answer: Promise<Paper[]> }) {
  return <PaperRows papers={use(answer)} />;
}

export default function Desk({ desk, district }: { desk: DeskInfo; district: District }) {
  // Asked once, for the first district only.
  const [answer] = useState(() => askDesk(desk.id, district));

  return (
    <section className="desk" id={desk.id}>
      <h2>{desk.name}</h2>
      <div className="papers">
        <Suspense fallback={<p className="waiting">Opening the desk…</p>}>
          <Papers answer={answer} />
        </Suspense>
      </div>
      <label className="note">
        Note for {desk.name}
        <input type="text" />
      </label>
    </section>
  );
}
