## The idea

A click does not end at the element it lands on. It goes up: from the word to the button, to the row, to the list, to the page. This is called **bubbling**. So the list hears every click in every row, also in rows that did not exist when you started to listen. One listener on `#board` is enough.

## Step by step

**1. Find the button.** The click may land on the icon or the number. `closest` starts at that element and climbs until something fits:

```js
const button = event.target.closest("button");
if (button === null) return;
```

On the text or in a gap there is no button above, `closest` gives `null`, and nothing should happen.

**2. Which button, which row?** `button.matches(".me-too")` tells the two kinds apart. `button.closest("li")` is the row.

**3. Let each row remember for itself.** `aria-pressed` says if this button is pressed, and `.count` holds its number. A new row brings both with it.

**4. Count the open rows afresh.**

```js
const count = board.querySelectorAll("li:not(.done)").length;
```

This is right after a new row and after `Solved`, so both call `showOpen`.

## Common mistakes

- **A listener on each button at the start.** It works for the first three complaints. `Tea has no ginger` came later and stays silent.
- **`event.target.matches(".me-too")`.** The target is the word inside, so a mouse click does nothing. `Enter` works, because then the target is the button.
- **No test for `null`.** A click on the text ends in a `TypeError` in the console.
- **One variable `pressed` for the whole board.** After `Me too` in the first row, the same click in the second row takes 1 away: 3 becomes 2.

## The whole solution

[[code-tabs]]
