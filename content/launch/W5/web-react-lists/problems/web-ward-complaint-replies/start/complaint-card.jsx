import { useState } from "react";
import ReplyBox from "./reply-box";

export default function ComplaintCard({ complaint }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="complaint">
      <h2>{complaint.title}</h2>
      <p className="from">{complaint.by}, {complaint.place}</p>
      <p className="text">{complaint.text}</p>
      <div className="actions">
        <button type="button" className="reply" aria-expanded={open} onClick={() => setOpen(!open)}>
          Reply <span className="sr-only">to {complaint.title}</span>
        </button>
      </div>
      {open && <ReplyBox />}
    </article>
  );
}
