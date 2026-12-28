## The idea

Three things in this form are not known at the place where they are written: which event comes, which element the ref will hold, and what the first `null` will turn into. TypeScript does not guess. Say each of them once, and it checks the rest.

## Step by step

**1. The events.** Inside `onChange={(event) => ...}` the type is known from the place. A handler with a name of its own is written before it has a place, so it says the type itself:

```tsx
function onReading(event: ChangeEvent<HTMLInputElement>) {
```

The select needs `HTMLSelectElement`, the form `SubmitEvent<HTMLFormElement>`. Import both from `react`: the browser has a `SubmitEvent` too, and it is another type.

**2. A result with two shapes.** A bill has units and an amount, a refusal has a reason. One shape with everything optional would allow a bill without an amount.

```tsx
type Result =
  | { kind: "bill"; units: number; amount: number }
  | { kind: "refused"; why: string };
```

**3. The state may be `null`.** `useState(null)` can only ever hold `null`. `useState<Result | null>(null)` says what comes later.

**4. The ref may be empty.** React fills it when the input is on the page. `useRef<HTMLInputElement>(null)` names the element, and `field.current?.focus()` does nothing while there is none.

**5. Look at the text first.** `Number("")` is 0. So ask the text whether it has digits only, and make a number after that.

## Common mistakes

- **`!result.units`.** 0 units is a real answer: the fixed amount is still to be paid.
- **`Number.isNaN` as the only test.** Nothing written becomes 0, and the new meter, which begins at 0, gets a bill.
- **Focus at the top of the handler.** Then a bill also pulls the focus away from the button.
- **`event: any`.** The error goes, and so does the help: `event.target.valeu` would pass.

## The whole solution

[[code-tabs]]
