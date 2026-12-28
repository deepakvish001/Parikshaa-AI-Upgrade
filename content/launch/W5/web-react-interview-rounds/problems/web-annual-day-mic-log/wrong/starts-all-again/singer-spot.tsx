import { useEffect, useLayoutEffect } from "react";
import { say } from "./backstage";
import type { Singer } from "./backstage";

export default function SingerSpot({ singer, volume }: { singer: Singer; volume: number }) {
  // The name, not the singer: the hall may send the same singer in a new object.
  const { name, song } = singer;

  useLayoutEffect(() => {
    say(`${name} stands on the mark`);
    return () => say(`${name} leaves the mark`);
  }, [name]);

  useEffect(() => {
    say(`${name} takes the mic`);
    return () => say(`${name} gives the mic back`);
  }, [name]);

  useEffect(() => say(`Volume ${volume}`), [volume]);

  return (
    <div className="spot">
      <p id="holder">{name} has the mic</p>
      <p className="song">{song}</p>
    </div>
  );
}
