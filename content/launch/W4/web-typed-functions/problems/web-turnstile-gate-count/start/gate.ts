interface Gate {
  inside: number;
  turnedAway: number;
  enter(this: Gate): void;
  leave(this: Gate): void;
  status(this: Gate): string;
}

export function makeGate(places: number): Gate {
  return {
    inside: 0,
    turnedAway: 0,
    enter() {
      this.inside += 1;
    },
    leave() {
      this.inside -= 1;
    },
    status() {
      return `${this.inside} of ${places} inside, ${this.turnedAway} turned away`;
    },
  };
}
