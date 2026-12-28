import { useState, useSyncExternalStore } from "react";
import { getRemarks, sendToOffice, subscribe } from "./office";
import { useDraft } from "./use-draft";

const pupils = ["Asha", "Imran", "Zoya"];

function Remark({ pupil, saved }: { pupil: string; saved: string }) {
  const { text, setText, status } = useDraft(saved, (remark) => sendToOffice(pupil, remark));

  return (
    <div className="remark">
      <label htmlFor="remark">Remark for {pupil}</label>
      <textarea id="remark" rows={4} maxLength={120} value={text} onChange={(event) => setText(event.target.value)} />
      <p className={status === "Saved" ? "status" : "status open"} id="status" aria-live="polite">{status}</p>
    </div>
  );
}

export default function ReportPage() {
  const [pupil, setPupil] = useState("Asha");
  // What the office has now. A remark that has just been saved comes back from here.
  const remarks = useSyncExternalStore(subscribe, getRemarks);

  return (
    <div className="report">
      <div className="pupils" role="group" aria-label="Pupils">
        {pupils.map((name) => (
          <button type="button" key={name} aria-pressed={name === pupil} onClick={() => setPupil(name)}>{name}</button>
        ))}
      </div>
      {/* The key gives each pupil a component, and so a draft, of their own. */}
      <Remark key={pupil} pupil={pupil} saved={remarks[pupil] ?? ""} />
    </div>
  );
}
