interface Gate {
  enter: () => void;
  leave: () => void;
  status: () => string;
}

let inside = 0;
let turnedAway = 0;

/** Counts people for one stand. */
export function makeGate(places: number): Gate {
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
