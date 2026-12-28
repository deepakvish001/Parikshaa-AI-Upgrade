import { useEffect } from "react";
import { say } from "./backstage";
import type { Singer } from "./backstage";

export default function SingerSpot({ singer }: { singer: Singer }) {
  useEffect(() => {
    say(`${singer.name} takes the mic`);
    return () => say(`${singer.name} gives the mic back`);
  });

  return (
    <div className="spot">
      <p id="holder">{singer.name} has the mic</p>
      <p className="song">{singer.song}</p>
    </div>
  );
}
