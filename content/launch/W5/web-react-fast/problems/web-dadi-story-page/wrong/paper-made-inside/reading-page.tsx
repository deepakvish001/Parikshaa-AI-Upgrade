import { useState, type ReactNode } from "react";
import Paragraph from "./paragraph";
import { story, title } from "./story";

const LARGEST = 5;

interface ToolsProps {
  size: number;
  night: boolean;
  onSize: (size: number) => void;
  onNight: (night: boolean) => void;
}

function Tools({ size, night, onSize, onNight }: ToolsProps) {
  return (
    <div className="tools" role="group" aria-label="Reading tools">
      <button type="button" aria-label="Smaller letters" aria-disabled={size === 1} onClick={() => size > 1 && onSize(size - 1)}>A−</button>
      <span className="size-now">Size {size} of {LARGEST}</span>
      <button type="button" aria-label="Larger letters" aria-disabled={size === LARGEST} onClick={() => size < LARGEST && onSize(size + 1)}>A+</button>
      <button type="button" className="paper-switch" aria-pressed={night} onClick={() => onNight(!night)}>Night paper</button>
    </div>
  );
}

export default function ReadingPage() {
  const [size, setSize] = useState(2);
  const [night, setNight] = useState(false);

  function Paper({ children }: { children: ReactNode }) {
    return (
      <article id="paper" className={`paper size-${size}${night ? " night" : ""}`}>
        <Tools size={size} night={night} onSize={setSize} onNight={setNight} />
        {children}
        <Tools size={size} night={night} onSize={setSize} onNight={setNight} />
      </article>
    );
  }

  return (
    <Paper>
      <h2>{title}</h2>
      {story.map((part) => (
        <Paragraph key={part.id} text={part.text} hard={{ word: part.word, meaning: part.meaning }} />
      ))}
    </Paper>
  );
}
