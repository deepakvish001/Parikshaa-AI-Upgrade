import { useState, type FormEvent } from "react";
import { saved, sendPledge, type Pledge } from "./server";

const hoursText = (hours: number) => `${hours} ${hours === 1 ? "hour" : "hours"}`;

export default function PledgePage() {
  const [pledges, setPledges] = useState<readonly Pledge[]>(saved);
  const [name, setName] = useState("");
  const [hours, setHours] = useState("");

  async function submit(event: FormEvent) {
    event.preventDefault();
    const pledge = { name, hours: Number(hours) };
    // Nothing is seen until the server has answered, and nobody hears of a failure.
    await sendPledge(pledge);
    setPledges([...pledges, pledge]);
    setName("");
    setHours("");
  }

  const total = pledges.reduce((sum, pledge) => sum + pledge.hours, 0);

  return (
    <section className="pledges">
      <form className="pledge-form" onSubmit={submit}>
        <label>Your name<input value={name} required autoComplete="off" onChange={(event) => setName(event.target.value)} /></label>
        <label>Hours<input value={hours} required inputMode="numeric" pattern="[1-9]" title="1 to 9" autoComplete="off" onChange={(event) => setHours(event.target.value)} /></label>
        <button type="submit">Pledge</button>
      </form>
      <ul className="list">
        {pledges.map((pledge, i) => (
          <li className="pledge" key={i}>
            <span className="who">{pledge.name}</span>
            <span className="hours">{hoursText(pledge.hours)}</span>
          </li>
        ))}
      </ul>
      <p id="total">Total: {hoursText(total)}</p>
    </section>
  );
}
