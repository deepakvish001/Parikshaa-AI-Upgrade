import { useState } from "react";

/** The state of one switch. Each component that calls this gets a switch of its own. */
export function useSwitch(startsOn = false) {
  const [on, setOn] = useState(startsOn);

  // No parameters: a button may hand its click event over, and nobody reads it.
  const flip = () => setOn((was) => !was);
  const turnOff = () => setOn(false);

  return { on, flip, turnOff };
}
