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
      return () => {
        const place = helpers.indexOf(helper);
        if (place !== -1) helpers.splice(place, 1);
      };
    },
    ring(meal) {
      let told = 0;
      helpers.forEach((helper) => {
        helper(meal);
        told += 1;
      });
      return told;
    },
  };
}
