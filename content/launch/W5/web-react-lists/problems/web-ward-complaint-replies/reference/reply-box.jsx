export default function ReplyBox({ draft, onDraft, onSend }) {
  function send() {
    if (draft.trim() !== "") onSend(draft.trim());
  }

  return (
    <div className="reply-box">
      <label>
        Your reply
        <textarea value={draft} onChange={(event) => onDraft(event.target.value)} />
      </label>
      <button type="button" className="send" onClick={send}>Send</button>
    </div>
  );
}
