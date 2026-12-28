export interface Board {
  id: string;
  pair: string;
  points: number;
}

/** The boards as they were entered this evening. */
export const entered: Board[] = [
  { id: "b1", pair: "Farida and Joy", points: 12 },
  { id: "b2", pair: "Imran and Lata", points: 7 },
  { id: "b3", pair: "Meenu and Tariq", points: 19 },
  { id: "b4", pair: "Gopal and Nisha", points: 7 },
];
