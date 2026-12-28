export const colours = ["red", "yellow", "white", "green"] as const;

export type Colour = (typeof colours)[number];
export type Dot = Colour | "plain";
/** The floor, row by row from the top. */
export type Dots = Dot[][];

export const startPattern: Dots = [
  ["plain", "red", "plain"],
  ["plain", "plain", "plain", "plain"],
  ["white", "plain", "yellow", "plain", "white"],
  ["plain", "plain", "plain", "plain"],
  ["plain", "red", "plain"],
];
