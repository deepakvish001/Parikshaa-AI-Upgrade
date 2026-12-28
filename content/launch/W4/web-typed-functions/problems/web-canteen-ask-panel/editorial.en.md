## The idea

`Promise<boolean | string | null>` is not false, but it tells the caller too little. `main.ts` asked a yes-or-no question and would still have to test for a text. We know more than that: **which** answer comes depends on **how** the function was called. Overloads say this, one line for each way to call.

```ts
export function ask(question: string): Promise<boolean>;
export function ask(question: string, choices: readonly string[]): Promise<string | null>;
```

These lines have no body. The one function with the body stands below them, and its own wide type is hidden from callers. TypeScript reads the lines from the top and takes the first that fits.

**When a union is enough.** If the answer has the same type for every call, do not write overloads. `show(value: string | number): void` is one line, and it also takes a value that is itself `string | number`. Two overloads, one for each type, would refuse that value.

## Step by step

**1. The empty list first.** There is nothing to choose, so `Promise.resolve(null)` ends it before anything is drawn.

**2. Remember who asked, then close the open question.**

```ts
const asker = document.activeElement;
closeOpen?.();
```

The order matters. Closing gives the focus back to the first button, so a line later `activeElement` is the wrong one.

**3. One way out.** Every button, `Escape` and the next question end in `finish`: remove the panel, give the focus back, resolve the promise. With one exit no path can forget a step.

**4. Draw, then focus.** An element can take the focus only when it is in the page, so `buttons[0].focus()` comes last.

## Common mistakes

- **Emptying `#ask` for the second question.** The panel is gone, but the first promise never gets an answer, and the code after its `await` never runs.
- **Reading `activeElement` too late.** The focus ends on the button that asked first.
- **Testing only `if (choices)`.** An empty list is truthy, so a panel opens with nothing but `Close`.
- **`Promise<any>`.** `main.ts` is quiet, but it would also be quiet about a real mistake.

## The whole solution

[[code-tabs]]
