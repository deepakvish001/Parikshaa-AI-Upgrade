// The upper station answers here. Every answer takes a moment.
const answers: Record<string, { left: number | null; ms: number }> = {
  "sat-1": { left: 12, ms: 200 },
  "sat-2": { left: 1, ms: 300 },
  "sat-3": { left: null, ms: 150 },
  "sat-4": { left: 24, ms: 250 },
  "sun-1": { left: 0, ms: 250 },
  "sun-2": { left: 7, ms: 200 },
  "sun-3": { left: 0, ms: 300 },
  "sun-4": { left: null, ms: 200 },
  "sun-5": { left: 2, ms: 150 },
};

let count = { open: 0, most: 0 };

/** Starts a new count of how many questions wait at the same moment. */
export function startCount(): void {
  count = { open: 0, most: 0 };
}

export function mostAtOnce(): number {
  return count.most;
}

/** Seats left on a trip, later. `null`: the trip is not running that day. */
export function seatsLeft(tripId: string): Promise<number | null> {
  const mine = count;
  const { left, ms } = answers[tripId];
  mine.open += 1;
  mine.most = Math.max(mine.most, mine.open);
  return new Promise((resolve) => {
    setTimeout(() => {
      mine.open -= 1;
      resolve(left);
    }, ms);
  });
}
