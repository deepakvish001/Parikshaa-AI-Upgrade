export type Colour = "red" | "blue" | "green" | "black";
export type Size = "S" | "M" | "L";

export interface Token {
  no: number;
  owner: string;
  colour: Colour;
}

export interface Cycle {
  slot: string;
  colour: Colour;
}

export interface Slip {
  rider: string;
  size: Size;
}

export interface Helmet {
  peg: number;
  size: Size;
}

export interface Evening {
  tokens: readonly Token[];
  cycles: readonly Cycle[];
  slips: readonly Slip[];
  helmets: readonly Helmet[];
}

export const evenings: Readonly<Record<string, Evening>> = {
  Monday: {
    tokens: [
      { no: 3, owner: "Meera", colour: "red" },
      { no: 5, owner: "Arjun", colour: "blue" },
      { no: 8, owner: "Salma", colour: "red" },
      { no: 9, owner: "Joseph", colour: "green" },
    ],
    cycles: [
      { slot: "A1", colour: "blue" },
      { slot: "A2", colour: "red" },
      { slot: "B1", colour: "red" },
      { slot: "B2", colour: "black" },
    ],
    slips: [
      { rider: "Kiran", size: "L" },
      { rider: "Zoya", size: "M" },
    ],
    helmets: [
      { peg: 4, size: "M" },
      { peg: 6, size: "L" },
      { peg: 7, size: "M" },
    ],
  },
  Tuesday: {
    tokens: [
      { no: 2, owner: "Farhan", colour: "red" },
      { no: 4, owner: "Nisha", colour: "red" },
      { no: 6, owner: "Gurpreet", colour: "blue" },
    ],
    cycles: [
      { slot: "A3", colour: "red" },
      { slot: "B4", colour: "blue" },
    ],
    slips: [
      { rider: "Lobsang", size: "S" },
      { rider: "Anita", size: "S" },
      { rider: "Kiran", size: "L" },
    ],
    helmets: [
      { peg: 1, size: "L" },
      { peg: 2, size: "S" },
    ],
  },
  Sunday: {
    tokens: [],
    cycles: [{ slot: "C1", colour: "green" }],
    slips: [{ rider: "Dev", size: "M" }],
    helmets: [],
  },
};
