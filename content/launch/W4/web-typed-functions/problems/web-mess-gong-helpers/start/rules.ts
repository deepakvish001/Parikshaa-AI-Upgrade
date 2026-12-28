// Nothing here runs on the page. These lines only ask the compiler about your types.
import { makeGong, type Helper, type Leave } from "./gong";

export function ask(names: string[]): number {
  const gong = makeGong();
  const helper: Helper = (meal) => names.push(meal);
  const leave: Leave = gong.add(helper);
  gong.add(() => false);
  gong.add(() => {});

  // @ts-expect-error Nobody may look at what a helper gives back.
  if (helper("Lunch")) names.pop();

  // @ts-expect-error Nobody may look at what leaving gives back.
  if (leave()) names.pop();

  // @ts-expect-error A helper is told the meal as a text, not as a number.
  gong.add((meal: number) => meal + 1);

  // @ts-expect-error A helper is told one thing: the meal.
  gong.add((meal: string, plates: number) => meal.length + plates);

  return gong.ring("Lunch");
}
