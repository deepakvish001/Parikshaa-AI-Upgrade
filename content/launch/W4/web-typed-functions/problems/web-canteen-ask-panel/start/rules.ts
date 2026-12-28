import { ask } from "./ask";

// Nobody runs this file. It only holds what the types must allow and what they must refuse.
export async function rules(): Promise<void> {
  const sure: boolean = await ask("Sure?");
  const dish: string | null = await ask("Which one?", ["Upma", "Poha"]);

  // @ts-expect-error without choices the answer is yes or no, never a text
  const text: string | null = await ask("Sure?");
  // @ts-expect-error with choices the answer is never true or false
  const flag: boolean = await ask("Which one?", ["Upma"]);
  // @ts-expect-error the panel can be closed without a choice, so null must be handled
  const always: string = await ask("Which one?", ["Upma"]);
  // @ts-expect-error the choices are texts
  await ask("How many?", [1, 2]);

  console.log(sure, dish, text, flag, always);
}
