import { useRef, useState } from "react";
import Action from "./action";

const plural = (pages) => (pages === 1 ? "1 page" : `${pages} pages`);

function Session() {
  const [running, setRunning] = useState(true);
  const [asking, setAsking] = useState(false);
  const seatAction = useRef(null);

  function answer(end) {
    setAsking(false);
    if (end) setRunning(false);
    // The question goes away, so the focus goes back to the action that asked it.
    seatAction.current?.focus();
  }

  return (
    <section>
      <h2>Session</h2>
      <p id="seat-note">{running ? "In use since 4:10" : "The seat is free"}</p>
      <Action
        ref={seatAction}
        id="seat-action"
        className={running ? "danger" : undefined}
        aria-expanded={asking}
        aria-describedby="seat-note"
        onClick={() => (running ? setAsking(true) : setRunning(true))}
      >
        {running ? "End the session" : "Start a session"}
      </Action>
      {asking && (
        <div className="question" role="group" aria-labelledby="question">
          <p id="question">End it now? Open files are lost.</p>
          <Action className="danger" onClick={() => answer(true)}>Yes, end it</Action>
          <Action onClick={() => answer(false)}>No, go on</Action>
        </div>
      )}
    </section>
  );
}

function Prints() {
  const [name, setName] = useState("");
  const [pages, setPages] = useState(1);
  const [sent, setSent] = useState(null);

  function send(event) {
    event.preventDefault();
    setSent(`${plural(pages)} for ${name || "seat 4"}, ₹${pages * 5}`);
  }

  return (
    <section>
      <h2>Prints</h2>
      <form onSubmit={send}>
        <label htmlFor="who">Name on the prints</label>
        <input id="who" autoComplete="off" value={name} onChange={(event) => setName(event.target.value)} />
        <div className="row">
          <Action disabled={pages === 1} onClick={() => setPages(pages - 1)}>One less</Action>
          <output>{plural(pages)}</output>
          <Action onClick={() => setPages(pages + 1)}>One more</Action>
        </div>
        <Action type="submit" className="primary">Send to the printer</Action>
      </form>
      <p id="sent" role="status">{sent === null ? "Nothing sent yet" : `Sent: ${sent}`}</p>
      <div className="row">
        <Action
          href={sent === null ? undefined : `data:text/plain;charset=utf-8,${encodeURIComponent(sent)}`}
          download="bill.txt"
          disabled={sent === null}
        >
          Save the bill
        </Action>
        <Action href="rules.html" target="_blank" rel="noreferrer">House rules</Action>
      </div>
    </section>
  );
}

export default function Counter() {
  return (
    <div className="counter">
      <Session />
      <Prints />
    </div>
  );
}
