export type Helper = (meal: string) => void;
export type Leave = () => void;

export interface Gong {
  add: (helper: Helper) => Leave;
  ring: (meal: string) => number;
}

/** A gong with its own helpers. A ring is for those who were there when it began. */
export function makeGong(): Gong {
  const helpers: Helper[] = [];

  return {
    add(helper) {
      helpers.push(helper);
      return () => helpers.splice(helpers.indexOf(helper), 1);
    },
    ring(meal) {
      const listening = [...helpers];
      for (const helper of listening) helper(meal);
      return listening.length;
    },
  };
}
