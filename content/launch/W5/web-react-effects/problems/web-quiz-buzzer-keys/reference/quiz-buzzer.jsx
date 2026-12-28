import { useEffect, useState } from "react";
import { ringBuzzer } from "./sound";
import { teams } from "./teams";

export default function QuizBuzzer() {
  const [question, setQuestion] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [buzzes, setBuzzes] = useState([]);

  // The window is outside React. The listener is there only while a question is open.
  useEffect(() => {
    if (!isOpen) return;

    function onKey(event) {
      const team = teams.find((one) => one.key === event.key.toUpperCase());
      if (!team) return;
      ringBuzzer();
      setBuzzes((old) => [...old, { question, name: team.name }]);
      setIsOpen(false);
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, question]);

  function openNext() {
    setQuestion(question + 1);
    setIsOpen(true);
  }

  return (
    <section className="quiz">
      <div className="host">
        <p className="state" id="state" aria-live="polite">
          {question === 0 ? "No question yet" : `Question ${question} is ${isOpen ? "open" : "closed"}`}
        </p>
        <button type="button" onClick={openNext}>Open question {question + 1}</button>
      </div>
      <div className="teams">
        {teams.map((team) => (
          <p className="team" key={team.key}><kbd>{team.key}</kbd> {team.name}</p>
        ))}
      </div>
      <div className="log">
        <h2>Who was first</h2>
        {buzzes.length === 0 && <p>Nobody has buzzed yet.</p>}
        <ol id="buzzes">
          {buzzes.map((buzz) => <li key={buzz.question}>Question {buzz.question}: {buzz.name}</li>)}
        </ol>
      </div>
    </section>
  );
}
