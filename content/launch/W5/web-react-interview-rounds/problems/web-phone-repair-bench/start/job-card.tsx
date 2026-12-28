import type { Job } from "./jobs";

type Props = { job: Job; canSend: boolean };

export default function JobCard({ job, canSend }: Props) {
  const phone = `${job.owner}'s phone`;
  return (
    <li className="card">
      <button type="button" className="handle" aria-label={`Move ${phone}`} aria-pressed="false">
        <span className="grip" />
      </button>
      <span className="phone" style={{ background: job.colour }} />
      <div className="about">
        <p className="owner">{job.owner}</p>
        <p className="fault">{job.fault}</p>
      </div>
      {canSend && <button type="button" className="send" aria-label={`Send on ${phone}`}>Send on</button>}
    </li>
  );
}
