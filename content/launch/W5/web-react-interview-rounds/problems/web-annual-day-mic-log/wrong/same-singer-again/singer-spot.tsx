import { useEffect, useLayoutEffect } from "react";
import { say } from "./backstage";
import type { Singer } from "./backstage";

export default function SingerSpot({ singer }: { singer: Singer }) {
  const { name, song } = singer;

  useLayoutEffect(() => {
    say(`${name} stands on the mark`);
    return () => say(`${name} leaves the mark`);
  }, [singer]);

  useEffect(() => {
    say(`${name} takes the mic`);
    return () => say(`${name} gives the mic back`);
  }, [singer]);

  return (
    <div className="spot">
      <p id="holder">{name} has the mic</p>
      <p className="song">{song}</p>
    </div>
  );
}
