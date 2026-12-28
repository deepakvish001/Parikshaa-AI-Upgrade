## The idea

Two questions hide in this drawer. **Where did the click land?** The event itself knows: `event.target` is the innermost element under the pointer. And **which filters are real?** Not the ticks, because a person may tick and then walk away. The real ones need a place of their own.

## Step by step

**1. Keep the used filters in a variable.** Only `Show` writes it:

```js
let applied = [];

showButton.addEventListener("click", () => {
  applied = boxes.filter((box) => box.checked).map((box) => box.value);
  showSarees(applied);
  drawer.close();
});
```

**2. Set the boxes when the drawer opens.**

```js
openButton.addEventListener("click", () => {
  for (const box of boxes) box.checked = applied.includes(box.value);
  drawer.showModal();
});
```

You could also clean up when it closes. But there are three ways to close and only one way to open, so here is the place where nothing can be forgotten.

**3. A click beside the sheet.** Clicks on anything in the dialog travel up to the dialog, so one listener there hears them all. For a click on the heading the target is the heading, and for one on empty space in the drawer it is `.sheet`. Only on the dark part is it the dialog itself:

```js
drawer.addEventListener("click", (event) => {
  if (event.target === drawer) drawer.close();
});
```

**4. What you need not write.** `showModal()` gives you Escape, blocks the page behind, and puts the focus back on `Filters` after each closing.

The same line works for a small dialog in the middle of the screen: a click on its `::backdrop` also has the dialog as its target. But there the padding of the dialog counts as "outside" too. Set the padding to 0 and give it to an inner box, as `.sheet` does here.

## Common mistakes

- **No test of the target.** Then ticking a box closes the drawer, as that click arrives at the dialog too.
- **A list of things that do not close**, such as `closest("label, button")`. The heading and the empty space were forgotten, and a slip of the finger shuts the drawer.
- **Cleaning up only in the `Close` button.** After Escape the old ticks are still there, and the drawer tells a lie about the list.
- **Clearing every box on opening.** The list is filtered by silk, but the drawer says it is not.

## The whole solution

[[code-tabs]]
