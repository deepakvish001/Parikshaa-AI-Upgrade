import { fareFor } from "./fare";

type Trip = { from: string; km: number; minutes: number };

export type Ride =
  | { kind: "free" }
  | ({ kind: "riding" } & Trip)
  | ({ kind: "waiting" } & Trip)
  | ({ kind: "toPay"; fare: number } & Trip);

export type Action =
  | { type: "start"; from: string }
  | { type: "drive"; km: number }
  | { type: "halt" }
  | { type: "goOn"; minutes: number }
  | { type: "finish" }
  | { type: "paid" };

/** The ride after an action. One that makes no sense now gives back a ride like it. */
export function meter(ride: Ride, action: Action): Ride {
  switch (action.type) {
    case "start":
      return ride.kind === "free" ? { kind: "riding", from: action.from, km: 0, minutes: 0 } : { ...ride };
    case "drive":
      return ride.kind === "riding" ? { ...ride, km: ride.km + action.km } : { ...ride };
    case "halt":
      return ride.kind === "riding" ? { ...ride, kind: "waiting" } : { ...ride };
    case "goOn":
      return ride.kind === "waiting" ? { ...ride, kind: "riding", minutes: ride.minutes + action.minutes } : { ...ride };
    case "finish":
      return ride.kind === "riding" ? { ...ride, kind: "toPay", fare: fareFor(ride.km, ride.minutes) } : { ...ride };
    case "paid":
      return ride.kind === "toPay" ? { kind: "free" } : { ...ride };
  }
}
