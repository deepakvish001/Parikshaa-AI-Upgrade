interface Gate {
  enter: () => void;
  leave: () => void;
  status: () => string;
}

/** Counts people for one stand. The counts live in this call, so the functions need no `this` and can be handed over. */
export function makeGate(places: number): Gate {
  let inside = 0;
  let turnedAway = 0;

  return {
    enter: () => {
      if (inside < places) inside += 1;
      else turnedAway += 1;
    },
    leave: () => {
      if (inside > 0) inside -= 1;
    },
    status: () => `${inside} of ${places} inside, ${turnedAway} turned away`,
  };
}
