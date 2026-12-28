import { useEffect, useEffectEvent, useState } from "react";
import { beep, connect } from "./radio";

interface Line {
  id: number;
  text: string;
}

export default function ControlRoom() {
  const [name, setName] = useState("Asha");
  const [sound, setSound] = useState(true);
  const [tower, setTower] = useState(1);
  const [onShift, setOnShift] = useState(true);
  const [log, setLog] = useState<Line[]>([]);
  const operator = name.trim() || "nobody";

  // What a call does. It always sees the operator and the tick of this moment.
  const onCall = useEffectEvent((tower: number, words: string) => {
    setLog((lines) => [...lines, { id: lines.length, text: `Tower ${tower}: ${words}. Taken by ${operator}` }]);
    if (sound) beep();
  });

  // The line itself depends on two things only. `connect` gives back the clean-up.
  useEffect(() => {
    if (!onShift) return;
    return connect(tower, (words) => onCall(tower, words));
  }, [tower, onShift]);

  return (
    <div className="desk">
      <label className="field">
        Operator on duty
        <input value={name} maxLength={20} autoComplete="off" onChange={(event) => setName(event.target.value)} />
      </label>
      <label className="field">
        Channel
        <select value={tower} onChange={(event) => setTower(Number(event.target.value))}>
          <option value={1}>Tower 1</option>
          <option value={2}>Tower 2</option>
          <option value={3}>Tower 3</option>
        </select>
      </label>
      <label className="tick">
        <input type="checkbox" checked={sound} onChange={(event) => setSound(event.target.checked)} /> Sound
      </label>
      <button type="button" onClick={() => setOnShift(!onShift)}>{onShift ? "End the shift" : "Start the shift"}</button>
      <h2>Log</h2>
      {log.length === 0 && <p className="quiet">No calls yet</p>}
      <ol id="log" aria-live="polite">
        {log.map((line) => (
          <li key={line.id}>{line.text}</li>
        ))}
      </ol>
    </div>
  );
}
