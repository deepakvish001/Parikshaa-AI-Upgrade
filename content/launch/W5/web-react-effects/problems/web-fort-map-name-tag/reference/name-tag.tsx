import { useLayoutEffect, useRef, useState } from "react";
import { EDGE, GAP, type Gate } from "./fort";

export default function NameTag({ gate }: { gate: Gate }) {
  const tag = useRef<HTMLDivElement>(null);
  const [place, setPlace] = useState({ left: 0, top: 0 });

  // Runs after the page has the new text and before the browser paints it.
  useLayoutEffect(() => {
    const box = tag.current;
    const map = box?.parentElement;
    if (!box || !map) return;
    const x = (gate.x / 100) * map.clientWidth;
    const y = (gate.y / 100) * map.clientHeight;

    const mostRight = map.clientWidth - EDGE - box.offsetWidth;
    const above = y - GAP - box.offsetHeight;
    setPlace({
      left: Math.max(EDGE, Math.min(x - box.offsetWidth / 2, mostRight)),
      top: above >= EDGE ? above : y + GAP,
    });
  }, [gate]);

  return (
    <div ref={tag} className="tag" style={place}>
      <b>{gate.name}</b>
      <span>{gate.note}</span>
    </div>
  );
}
