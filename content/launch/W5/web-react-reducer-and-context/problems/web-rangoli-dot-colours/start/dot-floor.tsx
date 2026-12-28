import type { Dots } from "./pattern";

interface Props {
  dots: Dots;
  /** Row and place count from 0. */
  onDot: (row: number, place: number) => void;
}

export default function DotFloor({ dots, onDot }: Props) {
  return (
    <div className="floor" role="group" aria-label="Rangoli">
      <svg viewBox="0 0 400 330" fill="none" stroke="#c98a76" strokeWidth="1.5" aria-hidden="true">
        <path d="M200 18 375 165 200 312 25 165ZM200 62 322 165 200 268 78 165Z" />
        <circle cx="200" cy="165" r="146" />
      </svg>
      {dots.map((line, row) => (
        <div className="line" key={row}>
          {line.map((dot, place) => (
            <button type="button" key={place} className={`dot ${dot}`} aria-label={`Row ${row + 1}, dot ${place + 1}, ${dot}`} onClick={() => onDot(row, place)} />
          ))}
        </div>
      ))}
    </div>
  );
}
