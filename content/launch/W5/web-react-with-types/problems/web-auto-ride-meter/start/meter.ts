// One bag of facts for everything: each fact may be there or not.
// So nothing says that a ride needs its km, and nobody noticed that one is missing.
export type Ride = {
  kind: "free" | "riding" | "waiting" | "toPay";
  from?: string;
  km?: number;
  minutes?: number;
  fare?: number;
};

export type Action = {
  type: "start" | "drive" | "halt" | "goOn" | "finish" | "paid";
  from?: string;
  km?: number;
  minutes?: number;
};

export function meter(ride: Ride, action: Action): Ride {
  switch (action.type) {
    case "start":
      return { kind: "riding", from: action.from };
    case "drive":
      return { ...ride, km: ride.km + action.km };
    default:
      return ride;
  }
}
