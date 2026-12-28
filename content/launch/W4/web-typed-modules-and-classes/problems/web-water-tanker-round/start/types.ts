/** Where the tanker stands with one stop. */
export enum Status {
  Waiting,
  Coming,
  Filled,
}

/** One stop on a round. `minutes` is there only when the driver has given a time. */
export interface Stop {
  place: string;
  litres: number;
  status: Status;
  minutes?: number;
}
