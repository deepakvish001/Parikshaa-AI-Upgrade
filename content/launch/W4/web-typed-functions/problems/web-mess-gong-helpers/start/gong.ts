// `undefined` here is a promise: every helper must give back undefined. main.ts shows that they do not.
export type Helper = (meal: string) => undefined;
export type Leave = () => undefined;

export interface Gong {
  add: (helper: Helper) => Leave;
  ring: (meal: string) => number;
}

export function makeGong(): Gong {
  return {
    add: () => () => undefined,
    ring: () => 0,
  };
}
