import { useEffect, useRef, useState } from "react";
import PromptBox from "./prompt-box";
import { roles, scenes } from "./scenes";

export default function Desk() {
  const [scene, setScene] = useState(scenes[0]);
  const [line, setLine] = useState(null);
  const [role, setRole] = useState("Kevat");
  const [note, setNote] = useState("");
  const [answers, setAnswers] = useState([]);
  const box = useRef(null);

  // What the box lets the desk ask for.
  useEffect(() => {
    setAnswers(Object.keys(box.current ?? {}).sort());
  }, []);

  function ask(what, ...words) {
    if (typeof box.current?.[what] !== "function") return setNote(`The box has no ${what}`);
    setNote("");
    return box.current[what](...words);
  }

  function askRole() {
    const found = ask("toRole", role);
    if (found === true) setNote(`${role}, get ready`);
    if (found === false) setNote(`No line for ${role}`);
  }

  return (
    <>
      <p id="cue" role="status">
        {line === null ? "Waiting for the box" : `Line ${line} of ${scene.lines.length} · ${scene.lines[line - 1]?.role}`}
      </p>
      <main>
        <h1>Ramleela rehearsal</h1>
        <div className="stage">
          <section className="desk" aria-labelledby="desk">
            <h2 id="desk">Director's desk</h2>
            <div className="buttons">
              <button type="button" onClick={() => ask("next")}>Next</button>
              <button type="button" onClick={() => ask("back")}>Back</button>
              <button type="button" onClick={() => { ask("next"); ask("next"); }}>Skip two</button>
              <button type="button" onClick={() => ask("toStart")}>To the start</button>
            </div>
            <div className="role">
              <label>
                Role
                <select value={role} onChange={(event) => setRole(event.target.value)}>
                  {roles.map((name) => <option key={name}>{name}</option>)}
                </select>
              </label>
              <button type="button" onClick={askRole}>Go to role</button>
            </div>
            <label>
              Scene
              <select value={scene.id} onChange={(event) => setScene(scenes.find((one) => one.id === event.target.value))}>
                {scenes.map((one) => <option key={one.id} value={one.id}>{one.name}</option>)}
              </select>
            </label>
            <p id="note" role="status">{note}</p>
            <p className="answers">The box answers to: <span id="answers">{answers.join(", ") || "nothing yet"}</span></p>
          </section>
          <PromptBox ref={box} scene={scene} onLine={setLine} />
        </div>
        <label className="notes">
          Notes for tomorrow
          <textarea rows="3" />
        </label>
      </main>
    </>
  );
}
