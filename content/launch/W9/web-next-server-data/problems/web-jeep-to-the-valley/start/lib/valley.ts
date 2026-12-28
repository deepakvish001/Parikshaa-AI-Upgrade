// The office on the hill has no line to the valley. A jeep carries the questions down and the answers up.
// Whatever is asked while it stands at the gate goes in the same trip. What is asked later waits for its next one.
const shared = globalThis as typeof globalThis & { jeep?: { trips: number; waiting: (() => void)[] } };
const jeep = (shared.jeep ??= { trips: 0, waiting: [] });

function ask<T>(answer: () => T): Promise<T> {
  return new Promise((resolve, reject) => {
    jeep.waiting.push(() => {
      try {
        resolve(answer());
      } catch (error) {
        reject(error);
      }
    });
    if (jeep.waiting.length === 1) setTimeout(leave, 30);
  });
}

function leave() {
  const asked = jeep.waiting.splice(0);
  jeep.trips += 1;
  setTimeout(() => asked.forEach((bringAnswer) => bringAnswer()), 20);
}

export const trips = () => jeep.trips;
export const forgetTrips = () => void (jeep.trips = 0);

export interface Trek {
  name: string;
  days: number;
  village: string;
  leaderId: string;
}

const TREKS: Record<string, Trek> = {
  "chandni-pass": { name: "Chandni Pass", days: 3, village: "Sarola", leaderId: "l-2" },
  "moonal-ridge": { name: "Moonal Ridge", days: 2, village: "Neelgaon", leaderId: "l-1" },
  "barfila-lake": { name: "Barfila Lake", days: 4, village: "Upper Kheri", leaderId: "l-3" },
};
const LEADERS: Record<string, string> = { "l-1": "Asha Rawat", "l-2": "Kamla Negi", "l-3": "Tashi Dorje" };
const WEATHER: Record<string, string> = { Sarola: "light snow", Neelgaon: "clear" };
const BUSES: Record<string, string> = { Sarola: "6:15 in the morning", Neelgaon: "7:40 in the morning", "Upper Kheri": "Tuesdays only" };

/** The trek of an address, or null. */
export const trekCalled = (slug: string): Promise<Trek | null> => ask(() => (Object.hasOwn(TREKS, slug) ? TREKS[slug] : null));
export const leaderOf = (leaderId: string): Promise<string> => ask(() => LEADERS[leaderId]);
export const busTo = (village: string): Promise<string> => ask(() => BUSES[village]);
/** Not every village has a weather post: where there is none, this question fails. */
export const weatherIn = (village: string): Promise<string> =>
  ask(() => {
    if (WEATHER[village] === undefined) throw new Error(`no weather post in ${village}`);
    return WEATHER[village];
  });
