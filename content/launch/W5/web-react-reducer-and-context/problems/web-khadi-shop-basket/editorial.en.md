## The idea

Three parts of the page need one basket, so its state stands above all of them, in `BasketProvider`. The rules stand together in one reducer. A row can go in two ways, and Undo depends on what came before: with every rule in one function, no button can forget one.

## Step by step

**1. The smallest state.** Only the rows, and what Undo needs:

```tsx
interface State {
  lines: readonly Line[];
  gone: { line: Line; before: readonly Line[] } | null;
}
```

The metres left, the badge and the bill all follow from `lines`. They are worked out, never stored.

**2. One path for all changes.** First find the new metres (for Remove they are 0), then decide. More than the roll: give back the same state. Zero: take the row out and remember the list as it was. Anything else: new rows, and `gone` is `null`, so the offer to undo ends by itself.

**3. Undo is cheap.** The reducer never changes an old list, so the list from before is still whole. Undo puts it back, and the row is at its old place with its old metres.

**4. Count in paise.** `207.2 * 2 + 390.4 * 1.5` gives `999.9999999999999` in JavaScript, and a customer with exactly ₹1,000 of cloth gets no rebate. In whole paise the sum is 100000.

**5. The focus.** When a row goes, its button goes too, and the browser drops the focus. An effect that depends on `removed` moves it to Undo. After Undo the row is a new element: when its Remove button arrives, its `ref` function gives it the focus.

## Common mistakes

- **Undo with `[...lines, line]`.** The row comes back, but at the end.
- **The limit only on the button.** The shelf has a button too. The rule belongs in the reducer; the button only shows it.
- **`disabled` on `+`.** Whoever presses it by keyboard loses the focus at the last half metre. `aria-disabled` says the same and keeps it.
- **`toFixed` at the end.** It hides the wrong sum on the page, but the rebate was already decided with it.

## The whole solution

[[code-tabs]]
