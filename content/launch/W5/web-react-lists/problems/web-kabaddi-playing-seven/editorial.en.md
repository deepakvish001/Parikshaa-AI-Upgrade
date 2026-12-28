## The idea

The page shows a lot, but only three facts are its own: **who is on the mat, who is captain, and who waits for a place**. The groups, the three lines of the board, the question and the words on every button follow from these. Keep three states and work out the rest on every draw, and no line can be out of date.

## Step by step

**1. Name the state.** `mat` is a list of shirt numbers, `captain` one number or `null`, `waiting` one number or `null`. The question is open when `waiting` is not `null`. A second state such as `isChoosing` could only disagree with it.

**2. Say what each button does.**

```jsx
function moveOf(player) {
  if (isOn(player)) return waiting === null ? "out" : "swap";
  return player.shirt === waiting ? "cancel" : "in";
}
```

**3. Let every change of the mat go through one function.** It takes one player out, puts others in, ends the question, and takes the captain's mark from a captain who leaves. Bring out, Send in and Swap out are then one line each, and none can forget a rule.

**4. Keep the row, and the focus stays.** The focus belongs to a button in the page. If React moves the row, the button lives on. If React makes a new row, it is gone.

```jsx
{[...playing, ...bench].map((player) => <PlayerRow key={player.shirt} … />)}
```

Keys are compared **inside one list only**. With `{playing.map(…)}` and `{bench.map(…)}` side by side, a player who changes group leaves one list and is new in the other, although the key is the same.

**5. Escape.** A key press rises from the button to the elements around it. One `onKeyDown` on the outer `div` hears it from every button.

## Common mistakes

- **`mat.length <= 7`.** With seven on the mat this is still true, and an eighth goes in.
- **Hiding the captain while he sits on the bench.** The old number is still in the state, and is back as soon as he is.
- **Counts kept in state.** Send in changes them, Swap out forgets.
- **Escape on the Cancel button only.** The coach has moved on to a Swap out button by then.

## If you want two real lists

With a `ul` for each group the row has to be made again. Then remember whose button was pressed, and give it the focus after the draw, with a ref and an effect.

## The whole solution

[[code-tabs]]
