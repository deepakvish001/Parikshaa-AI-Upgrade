import { useEffect, useState } from "react";
import { askVillage, villages, type Answer, type Village } from "./phone-line";

type Line = { state: "waiting" } | { state: "broken" } | { state: "answered"; answer: Answer };

function statusOf(village: Village | null, line: Line) {
  if (village === null) return "Pick a village";
  if (line.state === "waiting") return `Waiting for ${village}…`;
  if (line.state === "broken") return `The line to ${village} broke`;
  if (line.answer.days.length === 0) return `No doctor in ${village} this week, from call ${line.answer.call}`;
  return `${village}, from call ${line.answer.call}`;
}

export default function DoctorDays() {
  const [village, setVillage] = useState<Village | null>(null);
  const [line, setLine] = useState<Line>({ state: "waiting" });

  useEffect(() => {
    if (village === null) return;
    // Each run of the effect has a `current` of its own. The clean-up turns off only the one of its run.
    let current = true;
    askVillage(village).then(
      (answer) => { if (current) setLine({ state: "answered", answer }); },
      () => { if (current) setLine({ state: "broken" }); },
    );
    return () => { current = false; };
  }, [village]);

  function pick(name: Village) {
    setVillage(name);
    setLine({ state: "waiting" });
  }

  return (
    <section className="visits" aria-label="Doctor days">
      <fieldset>
        <legend>Village</legend>
        <div className="villages">
          {villages.map((name) => (
            <label className="village" key={name}>
              <input type="radio" name="village" checked={name === village} onChange={() => pick(name)} /> {name}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="answer" aria-live="polite">
        <p id="status">{statusOf(village, line)}</p>
        {line.state === "answered" && (
          <ul className="days">
            {line.answer.days.map((day) => <li className="day" key={day}>{day}</li>)}
          </ul>
        )}
      </div>
    </section>
  );
}
