On the canteen page a button asks something first, in the page and not with `window.confirm`. **Write `ask` in `ask.ts`**, with one name and two ways to call it:

- `ask(question)` gives `Promise<boolean>`. Its buttons are `Yes` and `No`.
- `ask(question, choices)` gives `Promise<string | null>`. One button for each choice, then `Close`, which gives `null`.

`main.ts` uses each answer with its exact type, so one mixed type for both calls is an error there. `rules.ts` holds lines the types must refuse, each under `@ts-expect-error`; if one gets through, Submit does not pass. No `any` and no `as` in `ask.ts`.

**The panel**

- Put an element with `role="dialog"` in `#ask`. It shows the question, and its accessible name is the question.
- It opens with the focus on its first button. Any answer removes it, and the focus goes back to the button that asked.
- `Escape` inside it gives `false` or `null`.
- A second question closes the open one first, as `Escape` does. After the second answer the focus goes to the button that asked second.
- With an empty list of choices no panel opens: the answer is `null` at once.

**Example.** **Cancel lunch**, then `Yes`: the slip says `Cancel lunch: yes`. **Change dish**, then `Curd rice`: `Dish: CURD RICE`. After `Close`: `Dish: nothing chosen`.
