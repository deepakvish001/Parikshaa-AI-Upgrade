import { useState } from "react";
import { useDrawn } from "./meter";

interface Props {
  text: string;
  hard: { word: string; meaning: string };
}

/** A paragraph of the story. It remembers by itself whether its meaning is open. */
export default function Paragraph({ text, hard }: Props) {
  useDrawn();
  const [open, setOpen] = useState(false);
  const [before, after] = text.split(hard.word);

  return (
    <p className="para">
      {before}
      <button type="button" className="hard" aria-expanded={open} onClick={() => setOpen(!open)}>{hard.word}</button>
      {open && <span className="meaning">{hard.meaning}</span>}
      {after}
    </p>
  );
}
