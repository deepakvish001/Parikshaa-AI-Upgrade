import { startTransition, useOptimistic, useRef, useState, type FormEvent } from "react";
import { saved, sendPledge, type Pledge } from "./server";

/** A pledge on this page. Its number is its place in the list, and tells it from all others. */
interface Entry extends Pledge {
  no: number;
  state: "saved" | "sending" | "failed";
  again?: boolean;
}

const hoursText = (hours: number) => `${hours} ${hours === 1 ? "hour" : "hours"}`;

export default function PledgePage() {
  // Only what the server has answered. A pledge on its way is laid over it until then.
  const [answered, setAnswered] = useState<Entry[]>(() => saved.map((pledge, no) => ({ ...pledge, no, state: "saved" })));
  const [entries, showSending] = useOptimistic(answered, (list, entry: Entry) =>
    list.some((one) => one.name === entry.name) ? list : [...list, entry],
  );
  const nextNo = useRef(saved.length);
  const nameField = useRef<HTMLInputElement>(null);
  const hoursField = useRef<HTMLInputElement>(null);

  function send({ name, hours }: Pledge) {
    const entry: Entry = { name, hours, no: nextNo.current++, state: "sending" };
    startTransition(async () => {
      showSending(entry);
      try {
        await sendPledge({ name, hours });
        setAnswered((list) => [...list, { ...entry, state: "saved" }]);
      } catch {
        const free = nameField.current!.value === "" && hoursField.current!.value === "";
        if (free) {
          nameField.current!.value = name;
          hoursField.current!.value = String(hours);
        }
        setAnswered((list) => [...list, { ...entry, state: "failed", again: !free }]);
      }
    });
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const pledge = { name: nameField.current!.value, hours: Number(hoursField.current!.value) };
    event.currentTarget.reset();
    setAnswered((list) => list.filter((entry) => entry.state !== "failed" || entry.again));
    send(pledge);
  }

  function sendAgain(entry: Entry) {
    setAnswered((list) => list.filter((one) => one !== entry));
    send(entry);
  }

  const listed = entries.filter((entry) => entry.state !== "failed").sort((a, b) => a.no - b.no);
  const failed = entries.filter((entry) => entry.state === "failed");
  const total = listed.reduce((sum, entry) => sum + (entry.state === "saved" ? entry.hours : 0), 0);

  return (
    <section className="pledges">
      <form className="pledge-form" onSubmit={submit}>
        <label>Your name<input ref={nameField} required autoComplete="off" /></label>
        <label>Hours<input ref={hoursField} required inputMode="numeric" pattern="[1-9]" title="1 to 9" autoComplete="off" /></label>
        <button type="submit">Pledge</button>
      </form>
      {failed.map((entry) => (
        <div className="failed" role="alert" key={entry.no}>
          {entry.name}'s pledge was not saved.
          {entry.again && <button type="button" onClick={() => sendAgain(entry)}>Send again</button>}
        </div>
      ))}
      <ul className="list">
        {listed.map((entry) => (
          <li className={entry.state === "sending" ? "pledge sending" : "pledge"} key={entry.no}>
            <span className="who">{entry.name}</span>
            {entry.state === "sending" && <span className="mark">being sent</span>}
            <span className="hours">{hoursText(entry.hours)}</span>
          </li>
        ))}
      </ul>
      <p id="total">Total: {hoursText(total)}</p>
    </section>
  );
}
