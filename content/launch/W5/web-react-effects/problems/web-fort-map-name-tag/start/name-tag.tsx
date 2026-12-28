import { useRef } from "react";
import type { Gate } from "./fort";

export default function NameTag({ gate }: { gate: Gate }) {
  const tag = useRef<HTMLDivElement>(null);
  // Your code: once the tag is on the page, `tag.current` is its element. How big is it, and where may it stand?

  return (
    <div ref={tag} className="tag" style={{ left: `${gate.x}%`, top: `${gate.y}%` }}>
      <b>{gate.name}</b>
      <span>{gate.note}</span>
    </div>
  );
}
