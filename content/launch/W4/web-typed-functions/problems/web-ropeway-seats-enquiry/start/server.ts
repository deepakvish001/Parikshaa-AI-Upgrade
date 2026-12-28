// The upper station answers here. Every answer takes two seconds.
const answers: Record<string, number | null> = {
  "sat-1": 12,
  "sat-2": 1,
  "sat-3": null,
  "sat-4": 24,
  "sun-1": 0,
  "sun-2": 7,
  "sun-3": 0,
  "sun-4": null,
  "sun-5": 2,
};

/** Answers on their way. The button "Bring the answers" brings them all now, one after another, so that nobody has to wait. */
const onTheWay = new Set<() => void>();

function twoSeconds(): Promise<void> {
  return new Promise((done) => {
    const arrive = () => {
      clearTimeout(timer);
      onTheWay.delete(arrive);
      done();
    };
    const timer = setTimeout(arrive, 2000);
    onTheWay.add(arrive);
  });
}

function bringNext(): void {
  const [arrive] = onTheWay;
  if (arrive === undefined) return;
  arrive();
  setTimeout(bringNext, 0);
}
document.querySelector("#now")!.addEventListener("click", bringNext);

let count = { open: 0, most: 0 };

/** Starts a new count of how many questions wait at the same moment. */
export function startCount(): void {
  count = { open: 0, most: 0 };
}

export function mostAtOnce(): number {
  return count.most;
}

/** Seats left on a trip, later. `null`: the trip is not running that day. */
export async function seatsLeft(tripId: string): Promise<number | null> {
  const mine = count;
  mine.open += 1;
  mine.most = Math.max(mine.most, mine.open);
  await twoSeconds();
  mine.open -= 1;
  return answers[tripId];
}
