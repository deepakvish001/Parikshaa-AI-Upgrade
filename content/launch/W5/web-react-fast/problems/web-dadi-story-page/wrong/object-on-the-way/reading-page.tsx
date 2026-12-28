import { memo, useState } from "react";
import Paragraph from "./paragraph";
import { story, title } from "./story";

const LARGEST = 5;
const QuietParagraph = memo(Paragraph);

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

  return (
    <article id="paper" className={`paper size-${size}${night ? " night" : ""}`}>
      <Tools size={size} night={night} onSize={setSize} onNight={setNight} />
      <h2>{title}</h2>
      {story.map((part) => (
        <QuietParagraph key={part.id} text={part.text} hard={{ word: part.word, meaning: part.meaning }} />
      ))}
      <Tools size={size} night={night} onSize={setSize} onNight={setNight} />
    </article>
  );
}
