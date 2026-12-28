import { EDGE, GAP, type Gate } from "./fort";

const WIDTH = 220;
const HEIGHT = 80;

export default function NameTag({ gate }: { gate: Gate }) {
  const above = `calc(${gate.y}% - ${GAP + HEIGHT}px)`;
  const left = `clamp(${EDGE}px, calc(${gate.x}% - ${WIDTH / 2}px), calc(100% - ${EDGE + WIDTH}px))`;

  return (
    <div className="tag" style={{ width: WIDTH, left, top: gate.y > 26 ? above : `calc(${gate.y}% + ${GAP}px)` }}>
      <b>{gate.name}</b>
      <span>{gate.note}</span>
    </div>
  );
}
