export type Helper = (meal: string) => void;
export type Leave = () => void;

export interface Gong {
  add: (helper: Helper) => Leave;
  ring: (meal: string) => number;
}

/** A gong with its own helpers. A ring is for those who were there when it began. */
export function makeGong(): Gong {
  const helpers = new Set<Helper>();

  return {
    add(helper) {
      helpers.add(helper);
      return () => helpers.delete(helper);
    },
    ring(meal) {
      const listening = [...helpers];
      for (const helper of listening) helper(meal);
      return listening.length;
    },
  };
}
