## The idea

The start times, the disabled buttons and the guest's act all follow from one thing: the order. So keep the order in **one place**, the `acts` array. A click changes the array and nothing else. Then the page is drawn again from it, and every part is right by itself.

## Step by step

**1. Draw everything from the array.** Walk through the acts and carry the time along:

```js
let start = START;
const rows = acts.map((act, index) => {
  const end = start + act.minutes;
  const row = makeRow(act, index, start);
  if (start <= GUEST && GUEST < end) guest.textContent = act.title;
  start = end;
  return row;
});
show.replaceChildren(...rows);
```

`<=` on one side and `<` on the other: an act that starts at 7:00 pm is on stage, one that ends at 7:00 pm is not. So exactly one act fits.

**2. Move in the array.** Take the act out, then put it in at its new place:

```js
const [act] = acts.splice(from, 1);
acts.splice(to, 0, act);
draw();
```

Each draw makes new rows, so each button knows the index its act has now.

**3. Give the focus back.** `replaceChildren` threw away the button that was pressed. The browser then drops the focus on the `<body>`, and a keyboard user has to walk through the page again. The act now stands at `to`, so we can find its new row:

```js
const row = show.children[to];
const same = row.querySelector(button);
(same.disabled ? row.querySelector("button:enabled") : same).focus();
```

**4. Mind the ends.** `focus()` on a disabled button does nothing at all, and gives no error. When an act reaches the top, its `Move up` is disabled, so the focus goes to its `Move down`.

## Common mistakes

- **Moving only the `<li>`.** The list looks right, but the times, the guest's act and the array still tell the old order.
- **Keeping the first index.** If the rows are made once and each click uses the index from that moment, the first move works and the second one moves the wrong act.
- **Focus by place, not by act.** After a move down, the button at the old place belongs to another act. Press Enter again and that one moves.
- **Trying it with the mouse only.** Press Enter four times on one button: that shows every focus bug in this problem.

## The whole solution

[[code-tabs]]
