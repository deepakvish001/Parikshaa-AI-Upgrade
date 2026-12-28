import { useState } from "react";
import ReplyBox from "./reply-box";

export default function ComplaintCard({ complaint }) {
  const [open, setOpen] = useState(false);
  const onToggle = () => setOpen(!open);
  // Only this card needs these two, so they stay here. The card is there even when its box is not.
  const [draft, setDraft] = useState("");
  const [replies, setReplies] = useState([]);

  function send(text) {
    setReplies([...replies, text]);
    setDraft("");
    onToggle();
  }

  return (
    <article className="complaint">
      <h2>{complaint.title}</h2>
      <p className="from">{complaint.by}, {complaint.place}</p>
      <p className="text">{complaint.text}</p>
      {replies.length > 0 && (
        <ul className="replies">
          {replies.map((reply, i) => <li key={i}>{reply}</li>)}
        </ul>
      )}
      <div className="actions">
        <button type="button" className="reply" aria-expanded={open} onClick={onToggle}>
          Reply <span className="sr-only">to {complaint.title}</span>
        </button>
        {!open && draft.trim() !== "" && <span className="draft-mark">Draft kept</span>}
      </div>
      {open && <ReplyBox draft={draft} onDraft={setDraft} onSend={send} />}
    </article>
  );
}
