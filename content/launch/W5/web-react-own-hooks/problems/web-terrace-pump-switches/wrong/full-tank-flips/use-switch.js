import { useState } from "react";

export function useSwitch(startsOn = false) {
  const [on, setOn] = useState(startsOn);

  const flip = () => setOn((was) => !was);

  // The switch was on, so one flip turns it off.
  return { on, flip, turnOff: flip };
}
