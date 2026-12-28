interface Gate {
  inside: number;
  turnedAway: number;
  enter(): void;
  leave(): void;
  status(): string;
}

export function makeGate(places: number): Gate {
  return {
    inside: 0,
    turnedAway: 0,
    enter() {
      if (this.inside < places) this.inside += 1;
      else this.turnedAway += 1;
    },
    leave() {
      if (this.inside > 0) this.inside -= 1;
    },
    status() {
      return `${this.inside} of ${places} inside, ${this.turnedAway} turned away`;
    },
  };
}
