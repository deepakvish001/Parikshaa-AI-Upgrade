import { useState } from "react";

export function useSwitch(startsOn = false) {
  const [on, setOn] = useState(startsOn);

  const flip = () => setOn(!on);
  const turnOff = () => setOn(false);

  return { on, flip, turnOff };
}
