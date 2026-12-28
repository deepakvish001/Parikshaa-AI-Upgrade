import { useState } from "react";
import { createRoot } from "react-dom/client";
import Riddle from "./riddle";

const riddles = [
  { question: "I drink water all day and never swallow. In May the whole house runs to me.", answer: "A clay pot" },
  { question: "I open when it rains and sleep behind the door when it is dry.", answer: "An umbrella" },
  { question: "I have teeth but never eat. I visit your hair each morning.", answer: "A comb" },
];

function PaheliNight() {
  const [at, setAt] = useState(0);
  const riddle = riddles[at];
  return (
    <>
      <Riddle key={at} question={riddle.question} answer={riddle.answer} />
      <button type="button" className="next" onClick={() => setAt((at + 1) % riddles.length)}>Next riddle</button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<PaheliNight />);
