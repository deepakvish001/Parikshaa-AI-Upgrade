import { useEffect, useState } from "react";

export default function WardInbox({ messages }) {
  const [openId, setOpenId] = useState(null);
  const [readIds, setReadIds] = useState([]);

  const isUnread = (message) => !message.read && !readIds.includes(message.id);
  const unread = messages.filter(isUnread).length;
  const open = messages.find((message) => message.id === openId);

  useEffect(() => {
    document.title = unread === 0 ? "Ward office" : `(${unread}) Ward office`;
  }, []);

  function show(message) {
    setOpenId(message.id);
    setReadIds([...readIds, message.id]);
    const left = isUnread(message) ? unread - 1 : unread;
    document.title = left === 0 ? "Ward office" : `(${left}) Ward office`;
  }

  function readAll() {
    setReadIds(messages.map((message) => message.id));
  }

  return (
    <div className="inbox">
      <div className="bar">
        <p aria-live="polite">{unread === 0 ? "All read" : `${unread} unread`}</p>
        <button type="button" disabled={unread === 0} onClick={readAll}>Mark all as read</button>
      </div>
      <ul className="list">
        {messages.map((message) => (
          <li key={message.id}>
            <button type="button" className={isUnread(message) ? "message unread" : "message"} aria-pressed={message.id === openId} onClick={() => show(message)}>
              <span className="from">{message.from}</span>
              <span className="subject">{message.subject}</span>
            </button>
          </li>
        ))}
      </ul>
      <article className="letter">
        {open ? (
          <>
            <p className="from">{open.from}</p>
            <h2>{open.subject}</h2>
            <p>{open.text}</p>
          </>
        ) : (
          <p className="nothing">Choose a message to read it here.</p>
        )}
      </article>
    </div>
  );
}
