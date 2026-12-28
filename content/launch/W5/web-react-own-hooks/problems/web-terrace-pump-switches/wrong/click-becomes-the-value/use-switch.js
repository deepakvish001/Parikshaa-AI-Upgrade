import { useState } from "react";

export function useSwitch(startsOn = false) {
  const [on, setOn] = useState(startsOn);

  // Can be called as flip(), flip(true) or flip(false).
  const flip = (value) => setOn((was) => (value === undefined ? !was : value));
  const turnOff = () => setOn(false);

  return { on, flip, turnOff };
}
