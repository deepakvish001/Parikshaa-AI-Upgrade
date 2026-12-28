import { useEffect, useState } from "react";
import { askVillage, villages, type Answer, type Village } from "./phone-line";

export default function DoctorDays() {
  const [village, setVillage] = useState<Village | null>(null);
  const [answer, setAnswer] = useState<Answer | null>(null);

  // Your code: an answer may come late, come after a newer one, or not come at all.
  useEffect(() => {
    if (village === null) return;
    askVillage(village).then(setAnswer, () => {});
  }, [village]);

  return (
    <section className="visits" aria-label="Doctor days">
      <fieldset>
        <legend>Village</legend>
        <div className="villages">
          {villages.map((name) => (
            <label className="village" key={name}>
              <input type="radio" name="village" checked={name === village} onChange={() => setVillage(name)} /> {name}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="answer" aria-live="polite">
        <p id="status">{answer === null ? "Pick a village" : `${village}, from call ${answer.call}`}</p>
        <ul className="days">
          {answer?.days.map((day) => <li className="day" key={day}>{day}</li>)}
        </ul>
      </div>
    </section>
  );
}
