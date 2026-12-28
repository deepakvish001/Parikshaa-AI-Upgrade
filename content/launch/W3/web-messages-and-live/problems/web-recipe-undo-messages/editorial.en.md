## The idea

There are three questions, and each needs its own small answer. Which message is on show? The **first in a queue**. May its time run? Only when **nobody is at the box**. Where does a row belong? In the **first order** of the list, which never changes.

## Step by step

**1. A queue of rows.** The deleted row itself is the entry: it holds the name, and it can go back into the list.

```js
function next() {
  queue.shift();
  show();
}
```

`show` writes the message of `queue[0]`, or empties the box. A delete adds a row at the end and calls `show` only when the queue was empty. So a new message never pushes away the one being read. Time running out, `Undo` and `Close` all end with `next()`.

**2. One function that decides about the time.**

```js
function runTime() {
  clearTimeout(timer);
  if (queue.length === 0 || pointed || box.contains(document.activeElement)) return;
  timer = setTimeout(next, SHOW_MS);
}
```

It always stops the old timer first, so there is never more than one. Then it looks at the facts. Call it whenever a fact may have changed: a new message, the pointer comes or goes, the focus comes or goes. A message that appears under a resting pointer is then right without extra code, though no `pointerenter` tells us about it.

During `focusout` the focus is on its way, and `document.activeElement` is not the new place yet. `setTimeout(runTime)` looks a moment later.

**3. Put the row back by the first order.**

```js
const after = order.slice(order.indexOf(row) + 1).find((other) => other.isConnected);
recipes.insertBefore(row, after ?? null);
```

Of the rows that came after it, take the first one still in the page. With `null`, `insertBefore` adds at the end.

**4. Move the focus before hiding.** A hidden button cannot hold the focus. The new row's `Delete` button is a good place, and a screen reader reads it: `Delete Dal dhokli` says that the row is back.

`#message` holds only the words and stands in the HTML from the start, so each message is heard. The buttons are beside it, not in the live region. 8000 ms is not long for someone who reads slowly. On a real page give even more, or let the message stay.

## Common mistakes

- **The newest message replaces the old one.** Two quick deletes, and the first can never be undone.
- **Waiting only for the mouse.** A keyboard user reaches `Undo`, and it vanishes under the focus.
- **Stopping the time only in `pointerenter`.** After a click on `Undo` the pointer is already there, and the next message gets no such event.
- **Remembering the next row.** That neighbour may be deleted too when the undo comes.

## The whole solution

[[code-tabs]]
