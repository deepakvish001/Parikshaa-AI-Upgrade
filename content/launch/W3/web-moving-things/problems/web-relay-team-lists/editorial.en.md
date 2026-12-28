## The idea

Keep three facts: the two lists, who is in hand, and **where that runner was picked up**. A key does not move anything itself. It only names a wanted place, a list and an index. One function, `carry`, checks the rules and moves the name. So every way of moving obeys the same rules.

## Step by step

**1. Move a name in the data.** Take it out first, then put it in:

```js
const from = placeOf(name);
lists[from.list].splice(from.index, 1);
lists[to.list].splice(to.index, 0, name);
```

After the name is out, `to.index` is simply the place it should have, also one step down. If the other list is shorter, `splice` puts the name at its end, so the short list and the empty list need no extra code.

**2. Ask the rules once.** The room counts only when the list changes:

```js
if (to.list !== from.list) {
  if (to.list === "Team" && lists.Team.length === TEAM_ROOM) {
    said.textContent = "Team is full";
    return;
  }
} else if (to.index === from.index || lists[to.list][to.index] === undefined) return;
```

**3. Remember the way back once.** `pickUp` stores `{ name, from: placeOf(name) }`. No step changes `from`, so Escape finds the first place, however far the runner went.

**4. Draw, focus, say.** Drawing makes new buttons, and the focused one is gone. So `show` finds the runner's new button, focuses it and writes the line. `role="status"` on `#said` makes a screen reader speak it.

**5. Use what a button gives.** Space and Enter already click a button, so picking up needs one `click` listener. For the arrows call `preventDefault()`, or the page scrolls too.

## Adding the hand

People also expect to drag. **The checks of this problem do not test dragging**, but it fits well: a pointer names a wanted place too, and ends in the same `carry`. A press that moves becomes a drag:

```js
let grip = null;

board.addEventListener("pointerdown", (event) => {
  const name = event.target.closest(".runner")?.textContent;
  if (name === undefined || event.button !== 0) return;
  grip = { id: event.pointerId, name, x: event.clientX, y: event.clientY, moving: false };
});

board.addEventListener("pointermove", (event) => {
  if (event.pointerId !== grip?.id) return;
  if (!grip.moving) {
    // Up to 6 px it is still a click.
    if (Math.hypot(event.clientX - grip.x, event.clientY - grip.y) < 6) return;
    grip.moving = true;
    board.setPointerCapture(event.pointerId);
    pickUp(grip.name);
  }
  const to = placeUnder(event);
  if (to !== null && held !== null) carry(to);
});
```

`setPointerCapture` sends every later event of this pointer to `board`, even when it leaves the page. Capture on `board`, not on the button: each draw throws the buttons away, and the capture would go with them.

The place comes from the boxes on the screen. We count the others whose middle is above the pointer:

```js
function placeUnder({ clientX, clientY }) {
  const list = Object.keys(boxes).find((name) => {
    const box = boxes[name].getBoundingClientRect();
    return box.left <= clientX && clientX <= box.right;
  });
  if (list === undefined) return null;
  const others = [...boxes[list].querySelectorAll('[aria-pressed="false"]')];
  const above = others.filter((runner) => {
    const box = runner.getBoundingClientRect();
    return box.top + box.height / 2 < clientY;
  });
  return { list, index: above.length };
}
```

Then the end. `pointerup` puts down; `pointercancel` (a call comes in, the browser takes the touch) goes back:

```js
function letGo(event, finish) {
  if (event.pointerId !== grip?.id) return;
  if (grip.moving && held !== null) finish();
  grip = null;
}
window.addEventListener("pointerup", (event) => letGo(event, putDown));
window.addEventListener("pointercancel", (event) => letGo(event, goBack));
```

One line of CSS stops the browser from scrolling when a finger moves on a runner:

```css
.runner { touch-action: none; }
```

## Common mistakes

- **Renewing the way back at each step.** Then Escape takes back one step only.
- **Asking the limit at every move.** Then nobody can change places inside a full team.
- **Forgetting the focus after Escape.** That step draws the lists too.
- **Dragging only.** Without the keys, many people cannot use the page at all.

## The whole solution

[[code-tabs]]
