import { useLayoutEffect } from "react";
import { say } from "./backstage";
import type { Singer } from "./backstage";
import SingerSpot from "./singer-spot";

export default function Stage({ singer, volume }: { singer: Singer; volume: number }) {
  useLayoutEffect(() => {
    say("Curtain opens");
    return () => say("Curtain closes");
  }, []);

  return (
    <div className="stage">
      <SingerSpot key={singer.name} singer={singer} volume={volume} />
      <p className="volume" id="volume">
        <span>Volume {volume}</span>
        {[1, 2, 3, 4, 5].map((step) => <i key={step} className={step <= volume ? "bar on" : "bar"} />)}
      </p>
    </div>
  );
}
