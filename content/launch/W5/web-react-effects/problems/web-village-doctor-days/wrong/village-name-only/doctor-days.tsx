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
  // One line for each village, so an answer never stands under another name.
  const [lines, setLines] = useState<Partial<Record<Village, Line>>>({});
  const line: Line = (village !== null && lines[village]) || { state: "waiting" };

  useEffect(() => {
    if (village === null) return;
    askVillage(village).then(
      (answer) => setLines((old) => ({ ...old, [village]: { state: "answered", answer } })),
      () => setLines((old) => ({ ...old, [village]: { state: "broken" } })),
    );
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
