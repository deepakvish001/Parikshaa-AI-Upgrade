import { useState } from "react";

export default function ReplyBox() {
  const [draft, setDraft] = useState("");

  return (
    <div className="reply-box">
      <label>
        Your reply
        <textarea value={draft} onChange={(event) => setDraft(event.target.value)} />
      </label>
      <button type="button" className="send">Send</button>
    </div>
  );
}
