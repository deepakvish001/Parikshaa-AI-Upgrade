// The railway's server. Every answer takes a moment.
export type Day = "today" | "tomorrow";

/** How many times each function was asked. */
export const asked = { status: 0, seats: 0, notice: 0 };

const pause = () => new Promise<void>((done) => setTimeout(done, 250));

const trains: Record<string, Record<Day, { platform: number | null; minutesLate: number }>> = {
  "421": { today: { platform: 3, minutesLate: 10 }, tomorrow: { platform: null, minutesLate: 0 } },
  "4211": { today: { platform: 1, minutesLate: 0 }, tomorrow: { platform: 2, minutesLate: 45 } },
  "77": { today: { platform: null, minutesLate: 25 }, tomorrow: { platform: 4, minutesLate: 0 } },
};

/** Where a train comes and how late it is. `platform` is `null` until one is given. */
export async function runningStatus(train: string, day: Day): Promise<{ platform: number | null; minutesLate: number }> {
  asked.status += 1;
  await pause();
  return trains[train][day];
}

/** Seats left in one coach. */
export async function seatsLeft(train: string, coach: number): Promise<number> {
  asked.seats += 1;
  await pause();
  return (coach * 17 + train.length * 5) % 30;
}

/** The notice of the day. The line is busy the first time. */
export async function noticeOfTheDay(): Promise<string> {
  asked.notice += 1;
  const busy = asked.notice === 1;
  await pause();
  if (busy) throw new Error("The line is busy");
  return "Lift 2 is closed. Use the ramp near the tea stall.";
}
