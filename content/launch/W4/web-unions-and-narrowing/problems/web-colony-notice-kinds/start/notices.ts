export interface Meeting {
  kind: "meeting";
  title: string;
  day: string;
  place: string;
}

export interface Repair {
  kind: "repair";
  title: string;
  hours: number;
}

export interface Dues {
  kind: "dues";
  title: string;
  amount: number;
}

/** New this week. `newDay` is there only once a new day is fixed. */
export interface Postponed {
  kind: "postponed";
  title: string;
  newDay?: string;
}

export type Notice = Meeting | Repair | Dues | Postponed;

export const wings: Record<string, Notice[]> = {
  a: [
    { kind: "dues", title: "Parking fee", amount: 450 },
    { kind: "meeting", title: "Yearly meeting", day: "Sunday", place: "the hall" },
    { kind: "repair", title: "Lift 2", hours: 3 },
    { kind: "postponed", title: "Tank cleaning", newDay: "Friday" },
  ],
  b: [
    { kind: "meeting", title: "Yoga group", day: "Tuesday", place: "the garden" },
    { kind: "dues", title: "Water bill", amount: 280 },
    { kind: "postponed", title: "Holi lunch" },
    { kind: "repair", title: "Stair lights", hours: 1 },
    { kind: "dues", title: "Diwali fund", amount: 100 },
    { kind: "postponed", title: "Pest spray", newDay: "Monday" },
  ],
};
