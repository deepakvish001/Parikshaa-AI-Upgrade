// The railway's server. Every answer takes two seconds.
export type Day = "today" | "tomorrow";

/** How many times each function was asked. */
export const asked = { status: 0, seats: 0, lost: 0 };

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

const trains: Record<string, Record<Day, { platform: number | null; minutesLate: number }>> = {
  "421": { today: { platform: 3, minutesLate: 10 }, tomorrow: { platform: null, minutesLate: 0 } },
  "4211": { today: { platform: 1, minutesLate: 0 }, tomorrow: { platform: 2, minutesLate: 45 } },
  "77": { today: { platform: null, minutesLate: 25 }, tomorrow: { platform: 4, minutesLate: 0 } },
};

/** Where a train comes and how late it is. `platform` is `null` until one is given. */
export async function runningStatus(train: string, day: Day): Promise<{ platform: number | null; minutesLate: number }> {
  asked.status += 1;
  await twoSeconds();
  return trains[train][day];
}

/** Seats left in one coach. */
export async function seatsLeft(train: string, coach: number): Promise<number> {
  asked.seats += 1;
  await twoSeconds();
  return (coach * 17 + train.length * 5) % 30;
}

/** Asks the desk for lost things. Its line is busy the first time. */
export async function lostThing(thing: string, place: string): Promise<string> {
  asked.lost += 1;
  const busy = asked.lost === 1;
  await twoSeconds();
  if (busy) throw new Error("The line is busy");
  return `${thing} at ${place}: kept at counter 2`;
}
