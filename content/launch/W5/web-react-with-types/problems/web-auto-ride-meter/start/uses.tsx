// Nothing here is drawn: this file tests your types `Ride` and `Action`.
// Under a note `@ts-expect-error` TypeScript must find an error. If your type allows such a use,
// there is no error to find, and you read here: Unused '@ts-expect-error' directive.
import { meter, type Action, type Ride } from "./meter";

export const rides: Ride[] = [
  { kind: "free" },
  { kind: "riding", from: "Bus Stand", km: 0, minutes: 0 },
  { kind: "waiting", from: "Bus Stand", km: 3, minutes: 0 },
  { kind: "toPay", from: "Bus Stand", km: 3, minutes: 5, fare: 88 },
];

export const actions: Action[] = [
  { type: "start", from: "Bus Stand" },
  { type: "drive", km: 3 },
  { type: "halt" },
  { type: "goOn", minutes: 5 },
  { type: "finish" },
  { type: "paid" },
];

export const refusedRides: Ride[] = [
  // @ts-expect-error A free auto came from nowhere.
  { kind: "free", from: "Bus Stand" },
  // @ts-expect-error A ride has km from its start, 0 too.
  { kind: "riding", from: "Bus Stand", minutes: 0 },
  // @ts-expect-error The fare is known only at the end.
  { kind: "waiting", from: "Bus Stand", km: 3, minutes: 0, fare: 88 },
  // @ts-expect-error A ride to pay has a fare.
  { kind: "toPay", from: "Bus Stand", km: 3, minutes: 5 },
  // @ts-expect-error There is no such kind.
  { kind: "parked" },
];

export const refusedActions: Action[] = [
  // @ts-expect-error Start from where?
  { type: "start" },
  // @ts-expect-error The km are a number, not a text.
  { type: "drive", km: "3" },
  // @ts-expect-error Go on after how many minutes?
  { type: "goOn" },
  // @ts-expect-error A halt has no km.
  { type: "halt", km: 3 },
  // @ts-expect-error There is no such type.
  { type: "honk" },
];

// @ts-expect-error A free auto has no fare to read.
export const fareOfFree = (ride: Ride) => (ride.kind === "free" ? ride.fare : 0);
// @ts-expect-error Not every ride has km: ask for its kind first.
export const kmOfAny = (ride: Ride) => ride.km;

export const farePaid = (ride: Ride): number => (ride.kind === "toPay" ? ride.fare : 0);
export const kmDriven = (action: Action): number => (action.type === "drive" ? action.km : 0);

export const honk = (ride: Ride) =>
  // @ts-expect-error `meter` takes an `Action`, and nothing wider.
  meter(ride, { type: "honk" });

// `any` would let everything through.
type IsAny<T> = 0 extends 1 & T ? true : false;
type Taken = Parameters<typeof meter>;
export const isAny: [IsAny<Ride>, IsAny<Action>, IsAny<Taken[0]>, IsAny<Taken[1]>] = [false, false, false, false];
