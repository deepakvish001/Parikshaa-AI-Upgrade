export interface Batch {
  id: string;
  name: string;
  time: string;
  /** This many swim, the others wait. */
  limit: number;
  fromAge: number;
  toAge: number;
}

export interface Swimmer {
  id: number;
  name: string;
  age: number;
}

export const batches: Batch[] = [
  { id: "early", name: "Early lap", time: "6 am", limit: 3, fromAge: 18, toAge: 60 },
  { id: "little", name: "Little fish", time: "8 am", limit: 2, fromAge: 6, toAge: 11 },
  { id: "school", name: "School team", time: "4 pm", limit: 4, fromAge: 12, toAge: 17 },
  { id: "evening", name: "Evening dip", time: "7 pm", limit: 3, fromAge: 18, toAge: 75 },
];

let lastId = 0;

/** A swimmer with an id that nobody else has. */
export function newSwimmer(name: string, age: number): Swimmer {
  lastId += 1;
  return { id: lastId, name, age };
}
