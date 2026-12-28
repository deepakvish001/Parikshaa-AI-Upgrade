## The idea

Going back is hard if you only know the score. Was the last ball a wide? Who was on strike before it? So do not keep the score at all. Keep the **list of balls**. The score, the count and the strike all follow from it: play the balls through from the first one. Then `Undo` is easy. Take the last ball off the list and play the shorter list through.

## Step by step

**1. What the page remembers** is one list of button texts:

```js
const balls = [];
```

**2. Play it through.** Every number starts from zero, each time:

```js
for (const ball of balls) {
  if (ball === "Wide") {
    runs += 1;
    continue;
  }
  legal += 1;
  if (ball === "Out") {
    wickets += 1;
    striker = BATTERS[wickets + 1];
  } else {
    runs += Number(ball);
    if (ball === "1" || ball === "3") [striker, partner] = [partner, striker];
  }
}
```

`continue` goes on to the next ball, so a wide never reaches `legal`. Two batters are in at the start, so the first new one is `BATTERS[2]`, and that is `wickets + 1` after the first wicket. The line with the square brackets swaps two variables.

**3. Draw.** Write the three texts, build the `li` elements again, and set `disabled` from the numbers: `legal === 6` for the balls, `balls.length === 0` for undo. Give it a value each time, `true` **or** `false`. Then an undo after the sixth ball opens the buttons again by itself.

**4. The clicks are tiny.** A ball does `balls.push(button.textContent)`, undo does `balls.pop()`, which removes the last one. Both then call `draw()`.

Six balls, or even six hundred, are played through long before anyone notices.

## Common mistakes

- **Undoing by subtracting.** The runs go back, but the strike stays with the wrong batter. After `Out` it is worse: nobody knows who was there before.
- **Remembering one old state.** It works for one undo, not for three.
- **Counting the wide.** The over then ends one ball too early.
- **Only ever setting `disabled = true`.** After an undo the buttons stay dead.

## The whole solution

[[code-tabs]]
