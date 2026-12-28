/** The answers so far: a field's id and what was chosen or written. A field nobody has touched is not there. */
export type Answers = Readonly<Record<string, string | undefined>>;

interface Asked {
  readonly id: string;
  readonly label: string;
  /** Said when the answer is missing or wrong. */
  readonly error: string;
}
export interface ChoiceField extends Asked {
  readonly kind: "choice";
  readonly choices: readonly { readonly text: string; readonly price?: number }[];
}
export interface NumberField extends Asked {
  readonly kind: "number";
  /** The answer goes from 1 to this. */
  readonly most: number;
  /** The price for each one. */
  readonly each?: number;
}
export interface TextField extends Asked {
  readonly kind: "text" | "phone";
}
export type Field = ChoiceField | NumberField | TextField;

export interface Step {
  readonly id: string;
  readonly title: string;
  readonly fields: readonly Field[];
}

/** Every step there is, in order. Not every booking needs all of them. */
export const steps: readonly Step[] = [
  {
    id: "event",
    title: "The event",
    fields: [{ kind: "choice", id: "event", label: "Event", error: "Choose an event", choices: [{ text: "Wedding", price: 6000 }, { text: "Meeting", price: 1500 }, { text: "Sports", price: 800 }] }],
  },
  {
    id: "guests",
    title: "The guests",
    fields: [
      { kind: "number", id: "guests", label: "Guests", error: "Write a number from 1 to 300", most: 300 },
      { kind: "choice", id: "cooking", label: "Cooking", error: "Choose where you cook", choices: [{ text: "In the hall", price: 1000 }, { text: "At home" }] },
    ],
  },
  {
    id: "kitchen",
    title: "The kitchen",
    fields: [{ kind: "number", id: "cylinders", label: "Gas cylinders", error: "Write a number from 1 to 9", most: 9, each: 900 }],
  },
  {
    id: "meeting",
    title: "The meeting",
    fields: [{ kind: "choice", id: "projector", label: "Projector", error: "Choose Yes or No", choices: [{ text: "Yes", price: 300 }, { text: "No" }] }],
  },
  {
    id: "game",
    title: "The game",
    fields: [{ kind: "choice", id: "game", label: "Game", error: "Choose a game", choices: [{ text: "Badminton" }, { text: "Table tennis", price: 200 }] }],
  },
  {
    id: "when",
    title: "Day and time",
    fields: [
      { kind: "choice", id: "day", label: "Day", error: "Choose a day", choices: [{ text: "Friday" }, { text: "Saturday" }, { text: "Sunday" }] },
      { kind: "choice", id: "time", label: "Time", error: "Choose a time", choices: [{ text: "Morning" }, { text: "Evening", price: 700 }] },
    ],
  },
  {
    id: "who",
    title: "Your name",
    fields: [
      { kind: "text", id: "name", label: "Name", error: "Write your name" },
      { kind: "phone", id: "phone", label: "Phone", error: "Write the 10 digits" },
    ],
  },
  { id: "look", title: "Look over", fields: [] },
];

/** Is this a right answer for the field? */
export function isGood(field: Field, answer: string | undefined): boolean {
  const text = (answer ?? "").trim();
  if (field.kind === "number") return /^\d+$/.test(text) && Number(text) >= 1 && Number(text) <= field.most;
  if (field.kind === "phone") return /^\d{10}$/.test(text);
  return text !== "";
}

/** 9500 becomes ₹9,500. */
export const rupees = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;
