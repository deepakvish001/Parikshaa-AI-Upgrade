import type { KeyboardEvent } from "react";
import type { Job } from "./jobs";

type Props = {
  job: Job;
  held: boolean;
  /** Another phone is held, or this one: all but the held handle rests. */
  busy: boolean;
  canSend: boolean;
  onHandle: () => void;
  onKey: (e: KeyboardEvent) => void;
  onSend: () => void;
};

export const handleId = (id: number) => `handle-${id}`;

export default function JobCard({ job, held, busy, canSend, onHandle, onKey, onSend }: Props) {
  const phone = `${job.owner}'s phone`;
  return (
    <li className={held ? "card held" : "card"}>
      <button type="button" className="handle" id={handleId(job.id)} aria-label={`Move ${phone}`} aria-pressed={held}
        disabled={busy && !held} onClick={onHandle} onKeyDown={onKey}>
        <span className="grip" />
      </button>
      <span className="phone" style={{ background: job.colour }} />
      <div className="about">
        <p className="owner">{job.owner}</p>
        <p className="fault">{job.fault}</p>
      </div>
      {canSend && <button type="button" className="send" aria-label={`Send on ${phone}`} disabled={busy} onClick={onSend}>Send on</button>}
    </li>
  );
}
