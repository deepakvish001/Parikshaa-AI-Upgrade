## The idea

The type of the props is a promise between two people: the one who writes the card and the one who uses it. It says what must be given, what may be left out, and which values make sense. If the promise is exact, a wrong card is found while typing, not on the notice board.

## Step by step

**1. Fixed texts for the kind.** `string` would also allow `"party"`, and then the card has a class that no style knows.

```tsx
kind: "meeting" | "camp" | "water";
```

**2. A question mark for what may be left out.** `seats?: number` means a number or `undefined`. A text such as `"12"` is still refused.

**3. `ReactNode` for what stands inside.** It is React's own type for everything a page can show: text, numbers, elements, lists and nothing. `string` would refuse the two paragraphs of the gram sabha. `any` would accept a function, which shows nothing.

**4. Ask the right question about the seats.**

```tsx
{seats !== undefined && <p className="seats">Seats left: {seats}</p>}
```

We want to know whether a number was given. `seats &&` asks something else: whether it is not 0. For 0 the answer is 0 itself, and React writes that 0 on the page.

**5. Give `children` a place and no test.** React shows nothing for `undefined`, so the empty card needs no `if`. The number 0 is shown like any other number.

## Common mistakes

- **`seats && ...`.** The full sewing class shows a lonely `0` instead of `Seats left: 0`.
- **`children ? ... : null`.** The village has 0 homes without a tap. That is good news, and it disappears.
- **`seats = 0` as the first value.** Now "not given" and "none left" look the same, and a meeting says that it is full.
- **`kind: any`.** The page works, but `kind="party"` is allowed. In `uses.tsx` the expected error is then missing, and TypeScript tells you so.

## The whole solution

[[code-tabs]]
